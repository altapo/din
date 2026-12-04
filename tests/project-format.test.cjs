const { test } = require('node:test');
const assert = require('node:assert/strict');
const { prepareImport, VERSION, MAX_TEXT_SIZE } = require('../js/project-format');
const { createStorage } = require('../js/storage');

const panel = () => ({ rails: [{ id: 'rail', slots: 18, devices: [{ id: 'device', title: 'Автомат', width: 2, start: 0 }] }] });
const read = value => prepareImport(JSON.stringify(value));

test('legacy arrays, wrapped projects and current format remain importable', () => {
    for (const input of [panel(), panel().rails, { project: panel() }, { schemaVersion: VERSION, ...panel() }]) {
        const result = read(input);
        assert.equal(result.rails[0].devices[0].id, 'device');
        assert.equal(result.schemaVersion, VERSION);
        assert.equal(result.notes, '');
    }
});

test('missing legacy IDs and positions are generated without overlap', () => {
    const result = read({ rails: [{ devices: [{ title: 'A', width: 2 }, { title: 'B', width: 3 }] }] });
    const devices = result.rails[0].devices;
    assert.notEqual(devices[0].id, devices[1].id);
    assert.deepEqual(devices.map(device => device.start), [0, 2]);
});

test('import/export preserves terminals, wire geometry, consumers and notes', () => {
    const input = panel();
    input.terminals = { top: [{ id: 'terminal', width: 2, start: 0, type: 'PE' }] };
    input.consumers = [{ id: 'consumer', name: 'Освещение', section: 'Дом', power: 150 }];
    input.rails[0].devices[0].consumerIds = ['consumer'];
    input.wires = [{ id: 'wire', fromDeviceId: 'device', toDeviceId: 'terminal', from: { dx: 1, dy: 2 }, bends: [{ dx: 20, dy: 30 }] }];
    input.notes = 'Заметка';
    const result = read(input);
    assert.deepEqual(read(result), result);
    assert.equal(result.wires.length, 1);
    assert.equal(result.terminals.top.length, 1);
});

test('HTML attribute injection and duplicate IDs are rejected', () => {
    for (const id of ['r"><img src=x onerror=alert(1)>', 'x" autofocus onfocus="alert(1)', {}, 42]) {
        const input = panel();
        input.rails[0].id = id;
        assert.throws(() => read(input), /идентификатор/);
    }
    const input = panel();
    input.rails[0].devices.push({ id: 'device', start: 3, width: 1 });
    assert.throws(() => read(input), /повторяющийся/);
    input.rails[0].devices.pop();
    input.terminals = { top: [{ id: 'device' }] };
    assert.throws(() => read(input), /повторяющийся/);
});

test('overflow, overlap and oversized devices cannot silently lose data', () => {
    const input = panel();
    input.rails[0].devices = Array.from({ length: 19 }, (_, i) => ({ id: `d${i}`, start: i, width: 1 }));
    assert.throws(() => read(input), /позиция/);
    input.rails[0].devices = [{ id: 'a', start: 0, width: 18 }, { id: 'b', start: 1, width: 1 }];
    assert.throws(() => read(input), /перекрывает/);
    input.rails[0].devices = [{ id: 'a', start: 1, width: 18 }];
    assert.throws(() => read(input), /границы/);
    input.terminals = { top: [{ id: 't', start: 17, width: 2 }] };
    input.rails[0].devices = [];
    assert.throws(() => read(input), /границы/);
});

test('malformed field types, unsupported versions and resource limits are rejected', () => {
    for (const patch of [{ subtitle: 42 }, { title: {} }, { width: '2' }, { phases: 42 }]) {
        const input = panel();
        Object.assign(input.rails[0].devices[0], patch);
        assert.throws(() => read(input));
    }
    for (const input of [null, { rails: [null] }, { rails: [] }, { rails: Array(101).fill({}) }, { schemaVersion: 999, ...panel() }]) {
        assert.throws(() => read(input));
    }
    assert.throws(() => prepareImport(' '.repeat(MAX_TEXT_SIZE + 1)), /5 МБ/);
    assert.throws(() => read({ ...panel(), notes: 42 }), /Заметки/);
    assert.throws(() => prepareImport('{broken'));
});

test('dangling connections and consumer links are rejected', () => {
    const input = panel();
    input.wires = [{ id: 'wire', fromDeviceId: 'device', toDeviceId: 'missing' }];
    assert.throws(() => read(input), /существующих/);
    delete input.wires;
    input.rails[0].devices[0].consumerIds = ['missing'];
    assert.throws(() => read(input), /неизвестного потребителя/);
});

test('storage read/write failures are reported without crashing the app', () => {
    const errors = [];
    const storage = createStorage(() => { throw new Error('denied'); }, error => errors.push(error.message));
    assert.equal(storage.read('draft'), null);
    assert.equal(storage.write('draft', 'data'), false);
    assert.deepEqual(errors, ['denied', 'denied']);
    const quota = createStorage(() => ({ setItem() { throw new Error('quota'); } }), error => errors.push(error.message));
    assert.equal(quota.write('draft', 'data'), false);
    assert.equal(errors.at(-1), 'quota');
});

test('storage successfully reads and writes exact data', () => {
    const values = new Map();
    const storage = createStorage(() => ({ getItem: key => values.get(key) ?? null, setItem: (key, value) => values.set(key, value) }), () => assert.fail('Unexpected error'));
    assert.equal(storage.read('draft'), null);
    assert.equal(storage.write('draft', '{"notes":"Щит"}'), true);
    assert.equal(storage.read('draft'), '{"notes":"Щит"}');
});

test('equipment numbers and wire coordinates cannot silently normalize away data', () => {
    const input = panel();
    input.rails[0].devices[0].number = 1;
    input.rails[0].devices.push({ id: 'second', number: 1, start: 5, width: 1 });
    assert.throws(() => read(input), /уже используется/);
    input.rails[0].devices[1].number = -1;
    assert.throws(() => read(input), /Номер оборудования/);
    input.rails[0].devices[1].number = null;
    input.wires = [{ id: 'wire', fromDeviceId: 'device', toDeviceId: 'second', from: { dx: 241 } }];
    assert.throws(() => read(input), /границы/);
    input.wires[0].from.dx = 240;
    input.wires[0].bends = [{ dx: 1801 }];
    assert.throws(() => read(input), /границы/);
});
