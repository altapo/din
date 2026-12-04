// Изолированные браузерные проверки: новый профиль, локальный сервер, без внешних шрифтов.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const http = require('node:http');
const { spawn, execFileSync } = require('node:child_process');
const { project: layoutProject, scenarios: layoutScenarios } = require('./scenarios/layout.cjs');
const renderingScenarios = require('./scenarios/rendering.cjs');

const root = path.resolve(__dirname, '..');
const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'din-browser-'));
const chromePath = process.env.CHROME_PATH || (process.platform === 'darwin'
    ? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
    : '/usr/bin/google-chrome');
const delay = ms => new Promise(resolve => setTimeout(resolve, ms));
const fixture = {
    rails: [{ id: 'rail', slots: 18, devices: [
        { id: 'device', title: 'Автомат <b>тест</b>', width: 2, start: 0, consumerIds: ['consumer'] },
        { id: 'second', title: 'Реле', width: 2, start: 4 }
    ] }],
    consumers: [{ id: 'consumer', name: 'Свет', power: 150 }],
    terminals: { top: [{ id: 'terminal', type: 'N', start: 0, width: 2 }] },
    wires: [{ id: 'wire', fromDeviceId: 'device', toDeviceId: 'terminal', color: 'N' }],
    notes: 'Исходный проект'
};

async function main() {
    const baseline = process.argv.find(argument => argument.startsWith('--baseline='))?.slice('--baseline='.length);
    if (baseline && (!process.argv.includes('--benchmark') || !/^[0-9a-f]{7,40}$/i.test(baseline))) {
        throw new Error('Use --baseline=<commit SHA> only with --benchmark.');
    }
    const baselineApp = baseline ? execFileSync('git', ['show', `${baseline}:js/app.js`], { cwd: root }) : null;
    const server = http.createServer((request, response) => {
        const filename = path.resolve(root, '.' + decodeURIComponent(new URL(request.url, 'http://localhost').pathname));
        if (!filename.startsWith(root + path.sep) && filename !== root) {
            response.writeHead(403).end();
            return;
        }
        const file = filename === root ? path.join(root, 'index.html') : filename;
        if (baselineApp && file === path.join(root, 'js/app.js')) {
            response.setHeader('Content-Type', 'text/javascript');
            response.end(baselineApp);
            return;
        }
        fs.readFile(file, (error, data) => {
            if (error) return response.writeHead(404).end();
            response.setHeader('Content-Type', file.endsWith('.js') ? 'text/javascript' : file.endsWith('.css') ? 'text/css' : 'text/html');
            response.end(data);
        });
    });
    await new Promise((resolve, reject) => {
        server.once('error', reject);
        server.listen(0, '127.0.0.1', resolve);
    });
    const chrome = spawn(chromePath, ['--headless', '--disable-gpu', '--no-sandbox', '--no-first-run', '--no-default-browser-check', '--remote-debugging-port=0', `--user-data-dir=${profile}`, 'about:blank'], { stdio: ['ignore', 'ignore', 'pipe'] });
    const chromeClosed = new Promise(resolve => chrome.once('close', resolve));
    let socket;
    let closeBrowser;
    try {
        const endpoint = await new Promise((resolve, reject) => {
            let stderr = '';
            const timer = setTimeout(() => reject(new Error('Chrome startup timed out: ' + stderr)), 15000);
            chrome.on('error', error => { clearTimeout(timer); reject(error); });
            chrome.stderr.on('data', chunk => {
                stderr += chunk;
                const match = stderr.match(/DevTools listening on (ws:\/\/[^\s]+)/);
                if (match) { clearTimeout(timer); resolve(new URL(match[1]).host); }
            });
        });
        const target = await (await fetch(`http://${endpoint}/json/new?about:blank`, { method: 'PUT' })).json();
        socket = new WebSocket(target.webSocketDebuggerUrl);
        await new Promise((resolve, reject) => { socket.onopen = resolve; socket.onerror = reject; });
        let nextId = 0;
        const pending = new Map();
        const exceptions = [];
        socket.onmessage = event => {
            const message = JSON.parse(event.data);
            if (message.method === 'Runtime.exceptionThrown') exceptions.push(message.params.exceptionDetails);
            const entry = pending.get(message.id);
            if (!entry) return;
            pending.delete(message.id);
            clearTimeout(entry.timer);
            if (message.error) entry.reject(new Error(JSON.stringify(message.error)));
            else entry.resolve(message.result);
        };
        const cdp = (method, params = {}) => new Promise((resolve, reject) => {
            const id = ++nextId;
            const timer = setTimeout(() => { pending.delete(id); reject(new Error(method + ' timed out')); }, 15000);
            pending.set(id, { resolve, reject, timer });
            socket.send(JSON.stringify({ id, method, params }));
        });
        closeBrowser = () => cdp('Browser.close');
        const evaluate = async expression => {
            const result = await cdp('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true });
            if (result.exceptionDetails) throw new Error(result.exceptionDetails.exception?.description || result.exceptionDetails.text);
            return result.result.value;
        };
        const check = async (name, expression) => {
            const result = await evaluate(expression);
            if (!result) console.error('Uncaught errors:', exceptions);
            assert.equal(result, true, name);
            console.log('PASS', name);
        };
        const ready = async () => {
            for (let i = 0; i < 100; i++) {
                if (await evaluate("document.readyState === 'complete' && Boolean(document.querySelector('.board'))")) return;
                await delay(50);
            }
            throw new Error('Application did not render: ' + JSON.stringify(exceptions));
        };
        const reload = async () => {
            await cdp('Page.navigate', { url: 'about:blank' });
            await cdp('Page.navigate', { url: appUrl });
            await ready();
        };
        await cdp('Runtime.enable');
        await cdp('Page.enable');
        await cdp('Network.enable');
        await cdp('Network.setBlockedURLs', { urls: ['*://fonts.googleapis.com/*', '*://fonts.gstatic.com/*', '*://cdn.jsdelivr.net/*'] });
        const appUrl = `http://127.0.0.1:${server.address().port}/`;
        await cdp('Page.navigate', { url: appUrl });
        await ready();
        if (process.argv.includes('--benchmark')) {
            await require('./benchmark.cjs')(evaluate);
            return;
        }
        for (const filename of fs.readdirSync(root).filter(name => /^din-panel-config-.*\.json$/.test(name))) {
            const raw = fs.readFileSync(path.join(root, filename), 'utf8');
            const original = JSON.parse(raw);
            const counts = await evaluate(`(() => {const project=parseImportConfig(${JSON.stringify(raw)}); return {devices:project.rails.reduce((sum,rail)=>sum+rail.devices.length,0),wires:project.wires.length};})()`);
            assert.equal(counts.devices, original.rails.reduce((sum, rail) => sum + rail.devices.length, 0), filename);
            assert.equal(counts.wires, original.wires?.length || 0, filename);
            console.log('PASS local legacy configuration', filename);
        }
        await check('fresh startup and default rails', "state.project.rails.length === 4 && document.querySelectorAll('.rail').length === 4");
        await check('icon search and icon buttons are deferred at startup', "mdiIconSearchIndex.size===0 && els.iconGridItems.children.length===0");
        for (const { name, run } of [...layoutScenarios, ...renderingScenarios]) {
            await check(name, `(async () => {
                const previous = { project: state.project, history: state.history.slice(), historyIndex: state.historyIndex };
                try {
                    state.project = parseImportConfig(${JSON.stringify(JSON.stringify(layoutProject))});
                    state.history = [];
                    state.historyIndex = -1;
                    recordHistory();
                    render();
                    return await (${run.toString()})();
                } finally {
                    Object.assign(state, previous);
                    clearTransientState();
                    render();
                }
            })()`);
        }
        await check('icon picker builds the search index on demand and keeps Russian aliases', "(() => { openDeviceModal({railId:state.project.rails[0].id}); const ready=mdiIconSearchIndex.size===mdiIcons.length && els.iconGridItems.children.length>0 && filterMdiIcons('насос').includes('mdi-pump'); closeDeviceModal(); return ready; })()");
        await evaluate(`openImportModal(); els.importInput.value = ${JSON.stringify(JSON.stringify(fixture))}; applyImportConfig(); flushAutosave();`);
        await check('import and escaped titles', "state.project.wires.length === 1 && document.querySelector('[data-device=\"device\"] strong').textContent === 'Автомат <b>тест</b>' && !document.querySelector('[data-device=\"device\"] strong b')");
        await check('normalization does not mutate its argument', "(() => { const p = createProject(); const rails = p.rails; return normalizeProject(p) !== p && p.rails === rails; })()");
        await evaluate("window.beforeInvalid = serializePortableConfig(); openImportModal(); els.importInput.value = JSON.stringify({rails:[{id:'bad\"><img src=x onerror=alert(1)>',devices:[]}]}); applyImportConfig();");
        await check('invalid import leaves current project and modal intact', "serializePortableConfig() === beforeInvalid && els.importModal.classList.contains('open') && els.importInfo.textContent.includes('идентификатор')");
        await evaluate('closeImportModal();');
        await check('undo and redo preserve data', "(() => { state.project.notes='Правка'; recordHistory(); render(); restoreHistory(-1); const undo=state.project.notes==='Исходный проект'; restoreHistory(1); return undo && state.project.notes==='Правка'; })()");
        await check('18-module labels preserve total physical width', "(() => { const rail={id:'wide',name:'Ряд'}; const device={id:'wide-device',title:'Широкий',width:18}; const box=document.createElement('div'); box.innerHTML=equipmentLabelHtml(device,rail,'plastron'); const labels=[...box.querySelectorAll('.equipment-label')]; return labels.length===2 && labels.reduce((sum,label)=>sum+Number(label.style.getPropertyValue('--modules')),0)===18 && labels.every(label=>Number(label.style.getPropertyValue('--modules'))<=12); })()");
        await evaluate("els.importConfig.focus(); openImportModal();");
        await check('modal traps Tab and restores focus', "(() => { const targets=modalFocusTargets(els.importModal); targets.at(-1).focus(); document.activeElement.dispatchEvent(new KeyboardEvent('keydown',{key:'Tab',bubbles:true,cancelable:true})); const next=document.activeElement===targets[0]; document.activeElement.dispatchEvent(new KeyboardEvent('keydown',{key:'Tab',shiftKey:true,bubbles:true,cancelable:true})); const previous=document.activeElement===targets.at(-1); closeImportModal(); return next && previous && document.activeElement===els.importConfig && els.deviceWidth.tabIndex===0 && els.targetRail.tabIndex===0; })()");
        await check('pointer cancellation restores the model and removes handlers', "(() => { const before=JSON.stringify(state.project); const cancel=trackPointerGesture({pointerId:7},()=>{state.project.notes='В движении';},()=>{throw new Error('Unexpected pointerup');}); window.dispatchEvent(new PointerEvent('pointermove',{pointerId:8})); if(JSON.stringify(state.project)!==before) return false; window.dispatchEvent(new PointerEvent('pointermove',{pointerId:7})); window.dispatchEvent(new PointerEvent('pointercancel',{pointerId:7})); window.dispatchEvent(new PointerEvent('pointermove',{pointerId:7})); return JSON.stringify(state.project)===before && activePointerCancel===null; })()");
        await check('resize preview preserves DOM nodes and defers autosave', "(async () => { const element=document.querySelector('[data-device=\"device\"]'); const oldStorage=localStorage.getItem(STORAGE_KEY+'-autosave'); state.project.rails[0].devices[0].width=3; scheduleBoardPreview(); await new Promise(requestAnimationFrame); const valid=element===document.querySelector('[data-device=\"device\"]') && element.style.getPropertyValue('--width')==='3' && localStorage.getItem(STORAGE_KEY+'-autosave')===oldStorage; render(); return valid; })()");
        await evaluate('flushAutosave();');
        const resize = await evaluate("(() => {const handle=document.querySelector('[data-resize=\"device\"][data-edge=\"right\"]');const r=handle.getBoundingClientRect();const body=handle.closest('[data-rail-body]').getBoundingClientRect();return {x:r.x+r.width/2,y:r.y+r.height/2,slot:body.width/18};})()");
        await cdp('Input.dispatchMouseEvent', { type: 'mousePressed', button: 'left', buttons: 1, x: resize.x, y: resize.y });
        await cdp('Input.dispatchMouseEvent', { type: 'mouseMoved', buttons: 1, x: resize.x + resize.slot, y: resize.y });
        await cdp('Input.dispatchMouseEvent', { type: 'mouseReleased', button: 'left', buttons: 0, x: resize.x + resize.slot, y: resize.y });
        await check('real resize commits layout and history', "state.project.rails[0].devices.find(device=>device.id==='device').width===4 && activePointerCancel===null && JSON.parse(state.history[state.historyIndex]).rails[0].devices.find(device=>device.id==='device').width===4");
        await evaluate('window.beforeCancel = JSON.stringify(state.project); flushAutosave();');
        const cancelHandle = await evaluate("(() => {const handle=document.querySelector('[data-resize=\"device\"][data-edge=\"right\"]');const r=handle.getBoundingClientRect();return {x:r.x+r.width/2,y:r.y+r.height/2};})()");
        await cdp('Input.dispatchMouseEvent', { type: 'mousePressed', button: 'left', buttons: 1, x: cancelHandle.x, y: cancelHandle.y });
        await cdp('Input.dispatchMouseEvent', { type: 'mouseMoved', buttons: 1, x: cancelHandle.x + resize.slot, y: cancelHandle.y });
        await check('pointercancel rolls back the real resize handler', "(() => { window.dispatchEvent(new PointerEvent('pointercancel',{pointerId:1})); return JSON.stringify(state.project)===beforeCancel && activePointerCancel===null && resizingDeviceId===null; })()");
        await cdp('Input.dispatchMouseEvent', { type: 'mouseReleased', button: 'left', buttons: 0, x: cancelHandle.x + resize.slot, y: cancelHandle.y });
        await evaluate("setAppPage('labels');");
        await delay(250);
        await check('label focus is restored after the dialog redraws labels', "(async () => { const label=document.querySelector('[data-label-device=\"device\"]'); label.focus(); editDevice('device'); closeDeviceModal(); await Promise.resolve(); return document.activeElement?.dataset.labelDevice==='device'; })()");
        await cdp('Emulation.setEmulatedMedia', { media: 'print' });
        await evaluate("document.body.classList.add('print-labels');");
        await check('print layout uses physical dimensions and hides storage warnings', "Math.abs(els.labelSheet.getBoundingClientRect().width - 297*96/25.4) < 1 && getComputedStyle(storageNotice).display==='none'");
        await cdp('Emulation.setEmulatedMedia', { media: '' });
        await evaluate("document.body.classList.remove('print-labels'); setAppPage('board');");
        await check('dialog saves an 18-module device without shrinking it', "(() => { const p=normalizeProject({rails:[{id:'wide',slots:18,devices:[{id:'wide-device',title:'Широкий',width:18,start:0}]}]}); const previous=state.project; state.project=p; render(); editDevice('wide-device'); els.deviceTitle.value='Новое название'; applyDevice(); const valid=state.project.rails[0].devices[0].width===18; state.project=previous; recordHistory(); render(); return valid; })()");
        await check('quota failure keeps the app usable and shows a persistent warning', "(() => { const original=Storage.prototype.setItem; Storage.prototype.setItem=()=>{throw new DOMException('Full','QuotaExceededError');}; state.project.notes='После ошибки'; recordHistory(); render(); const result=flushAutosave(); Storage.prototype.setItem=original; return result===false && !document.getElementById('storageNotice').hidden && !els.undoProject.disabled && Boolean(document.querySelector('.board')); })()");
        await evaluate("document.getElementById('resumeAutosave').click(); flushAutosave();");
        await check('backup stores the previous valid project', "JSON.parse(localStorage.getItem(STORAGE_KEY+'-backup')).notes !== state.project.notes");
        await evaluate(`flushAutosave(); localStorage.setItem(STORAGE_KEY+'-backup', ${JSON.stringify(JSON.stringify(fixture))}); localStorage.setItem(STORAGE_KEY+'-autosave', '{broken');`);
        // Navigate away without allowing pagehide to overwrite the deliberately damaged source.
        await evaluate('autosavePaused = true;');
        await reload();
        await delay(400);
        await check('corrupted autosave is preserved and backup recovered', "localStorage.getItem(STORAGE_KEY+'-autosave') === '{broken' && state.project.notes==='Исходный проект' && autosavePaused && !storageNotice.hidden && !downloadRecovery.hidden");
        await evaluate("resumeAutosave.click();");
        await check('resuming archives damaged source before replacing it', "!autosavePaused && storageNotice.hidden && JSON.parse(localStorage.getItem(STORAGE_KEY+'-autosave')).notes==='Исходный проект' && Object.keys(localStorage).some(key=>key.startsWith(STORAGE_KEY+'-recovery-') && localStorage.getItem(key)==='{broken')");
        await reload();
        await check('saved project survives reload', "state.project.rails[0].devices.length===2 && state.project.wires.length===1 && state.project.notes==='Исходный проект'");
        await cdp('Page.addScriptToEvaluateOnNewDocument', { source: "Object.defineProperty(window,'localStorage',{get(){throw new DOMException('Denied','SecurityError')}});" });
        await reload();
        await check('blocked storage does not prevent startup', "Boolean(document.querySelector('.board')) && !storageNotice.hidden");
        assert.deepEqual(exceptions, [], 'Uncaught browser errors');
        console.log('PASS no uncaught browser errors');
    } finally {
        if (closeBrowser) await closeBrowser().catch(() => chrome.kill('SIGTERM'));
        socket?.close();
        if (!closeBrowser) chrome.kill('SIGTERM');
        await chromeClosed;
        await new Promise(resolve => server.close(resolve));
        fs.rmSync(profile, { recursive: true, force: true, maxRetries: 10, retryDelay: 200 });
    }
}
main().catch(error => { console.error(error); process.exitCode = 1; });
