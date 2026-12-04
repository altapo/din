// Проверки поведения оптимизаций: сохранение DOM, актуальность связей и история.
module.exports = [
    {
        name: 'editing notes preserves the board, consumer panel, selectors and visible labels',
        run: () => {
            setAppPage('labels');
            try {
                const board = els.rails.querySelector('.board');
                const consumers = els.rails.querySelector('.consumers-panel');
                const option = els.targetRail.firstElementChild;
                const label = els.labelSheet.querySelector('.equipment-label');
                state.project.notes = 'Изменена только заметка';
                recordHistory();
                render();
                return board === els.rails.querySelector('.board')
                    && consumers === els.rails.querySelector('.consumers-panel')
                    && option === els.targetRail.firstElementChild
                    && label === els.labelSheet.querySelector('.equipment-label');
            } finally {
                setAppPage('board');
            }
        }
    },
    {
        name: 'editing a consumer updates its card without rebuilding the board',
        run: () => {
            const board = els.rails.querySelector('.board');
            const card = els.rails.querySelector('[data-consumer="consumer"]');
            findConsumer('consumer').name = 'Новая нагрузка';
            recordHistory();
            render();
            const updated = els.rails.querySelector('[data-consumer="consumer"]');
            return board === els.rails.querySelector('.board') && card !== updated && updated.textContent.includes('Новая нагрузка');
        }
    },
    {
        name: 'hidden labels are deferred and refresh when their page opens',
        run: () => {
            const previous = els.labelSheet.innerHTML;
            findDevice('a').device.title = 'Новое название для маркировки';
            recordHistory();
            render();
            const deferred = els.labelSheet.innerHTML === previous;
            setAppPage('labels');
            const refreshed = els.labelSheet.textContent.replace(/\u00ad/g, '').includes('Новое название для маркировки');
            setAppPage('board');
            return deferred && refreshed;
        }
    },
    {
        name: 'label settings refresh the preview and repeated renders retain its DOM',
        run: () => {
            const oldHeight = state.labelHeight;
            setAppPage('labels');
            try {
                const previous = els.labelSheet.querySelector('.equipment-label');
                els.labelHeight.value = '36';
                updateLabelHeight({ type: 'change' });
                const current = els.labelSheet.querySelector('.equipment-label');
                renderLabels();
                return current !== previous && current === els.labelSheet.querySelector('.equipment-label')
                    && els.labelSheet.style.getPropertyValue('--label-height') === '36mm';
            } finally {
                state.labelHeight = oldHeight;
                els.labelHeight.value = String(oldHeight);
                setAppPage('board');
            }
        }
    },
    {
        name: 'phase filtering keeps device nodes and wire paths in place',
        run: async () => {
            findDevice('a').device.phases = ['L1'];
            findDevice('b').device.phases = ['L2'];
            recordHistory();
            render();
            await new Promise(requestAnimationFrame);
            const device = els.rails.querySelector('[data-device="a"]');
            const path = els.rails.querySelector('.wire-layer path');
            els.topbar.querySelector('[data-phase-filter="L1"]').click();
            const valid = device === els.rails.querySelector('[data-device="a"]')
                && !device.classList.contains('phase-filtered')
                && els.rails.querySelector('[data-device="b"]').classList.contains('phase-filtered')
                && path !== null && path === els.rails.querySelector('.wire-layer path');
            state.phaseFilter = null;
            syncBoardSelection();
            return valid;
        }
    },
    {
        name: 'consumer lookup reflects reassignment before rendering',
        run: () => {
            if (findDeviceByConsumer('consumer').device.id !== 'a') return false;
            linkConsumerToDevice('consumer', 'b');
            if (findDeviceByConsumer('consumer').device.id !== 'b') return false;
            linkConsumerToDevice('consumer', 'a');
            return findDeviceByConsumer('consumer').device.id === 'a';
        }
    },
    {
        name: 'terminal lookup follows cross-row moves before rendering',
        run: () => {
            if (findTerminal('terminal').row !== 'top') return false;
            if (!moveTerminalTo('bottom', 'terminal', 3)) return false;
            const moved = findTerminal('terminal');
            if (moved.row !== 'bottom' || moved.terminal.start !== 3) return false;
            return moveTerminalTo('top', 'terminal', 0) && findTerminal('terminal').row === 'top';
        }
    },
    {
        name: 'a committed edit normalizes once and shares exact JSON with history and autosave',
        run: () => {
            const original = normalizeProject;
            let normalizations = 0;
            normalizeProject = project => { normalizations++; return original(project); };
            try {
                state.project.notes = 'Одна подготовка данных';
                recordHistory();
                render();
                flushAutosave();
                const snapshot = JSON.stringify(state.project);
                return normalizations === 1 && state.history[state.historyIndex] === snapshot
                    && localStorage.getItem(STORAGE_KEY + '-autosave') === snapshot;
            } finally {
                normalizeProject = original;
            }
        }
    },
    {
        name: 'wire colour changes autosave even without a full render',
        run: () => {
            const board = els.rails.querySelector('.board');
            state.selectedWireId = 'at';
            setCurrentWireColor('PE');
            flushAutosave();
            const saved = JSON.parse(localStorage.getItem(STORAGE_KEY + '-autosave'));
            return saved.wires.find(wire => wire.id === 'at').color === 'PE'
                && state.history[state.historyIndex] === JSON.stringify(state.project)
                && board === els.rails.querySelector('.board');
        }
    },
    {
        name: 'consecutive renders do not cancel pending wire geometry updates',
        run: async () => {
            findDevice('a').device.title = 'Изменение щита';
            recordHistory();
            render();
            const board = els.rails.querySelector('.board');
            state.project.notes = 'Следом изменена заметка';
            recordHistory();
            render();
            await new Promise(requestAnimationFrame);
            return board === els.rails.querySelector('.board') && board.querySelectorAll('[data-wire]').length >= 3;
        }
    },
    {
        name: 'history stays within its memory budget and preserves the latest edits',
        run: () => {
            const text = 'я'.repeat(99990);
            for (let i = 0; i < 95; i++) {
                state.project.notes = String(i) + text;
                recordHistory();
            }
            const bytes = state.history.reduce((sum, entry) => sum + entry.length * 2, 0);
            const latest = state.project.notes;
            restoreHistory(-1);
            const restored = state.project.notes.startsWith('93я');
            restoreHistory(1);
            return bytes <= HISTORY_MEMORY_LIMIT && state.history.length < 95
                && restored && state.project.notes === latest;
        }
    },
    {
        name: 'an edit after undo discards the obsolete redo branch',
        run: () => {
            state.project.notes = 'Первая';
            recordHistory();
            state.project.notes = 'Вторая';
            recordHistory();
            restoreHistory(-1);
            state.project.notes = 'Новая ветка';
            recordHistory();
            restoreHistory(1);
            return state.project.notes === 'Новая ветка' && state.historyIndex === state.history.length - 1;
        }
    }
];
