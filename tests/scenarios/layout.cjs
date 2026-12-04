// Эти сценарии исполняются в браузере и вызывают реальные функции приложения.
const project = {
    rails: [{ id: 'rail', slots: 18, devices: [
        { id: 'a', title: 'Автомат', width: 2, start: 0, consumerIds: ['consumer'] },
        { id: 'b', title: 'Реле', width: 2, start: 4 }
    ] }],
    consumers: [{ id: 'consumer', name: 'Освещение', power: 100 }],
    terminals: { top: [{ id: 'terminal', type: 'N', start: 0, width: 2 }] },
    wires: [
        { id: 'ab', fromDeviceId: 'a', toDeviceId: 'b' },
        { id: 'at', fromDeviceId: 'a', toDeviceId: 'terminal' },
        { id: 'bt', fromDeviceId: 'b', toDeviceId: 'terminal' }
    ]
};

const scenarios = [
    {
        name: 'placement finds the nearest free slot and ignores the moving device',
        run: () => {
            const rail = { slots: 8, devices: [{ id: 'a', start: 2, width: 2 }] };
            return findNearestFreeStart(rail, 1, 2) === 1
                && findNearestFreeStart(rail, 2, 2, 'a') === 2
                && findNearestFreeStart(rail, 2, -10) === 0
                && findNearestFreeStart(rail, 2, 20) === 6;
        }
    },
    {
        name: 'full rails and oversized devices cannot accept another device',
        run: () => {
            const rail = { slots: 4, devices: [{ id: 'a', start: 0, width: 4 }] };
            return findNearestFreeStart(rail, 1, 0) === null
                && findNearestFreeStart(rail, 5, 0) === null;
        }
    },
    {
        name: 'insertion shifts the right-hand chain without mutating its preview',
        run: () => {
            const rail = { slots: 8, devices: [
                { id: 'a', start: 0, width: 2 },
                { id: 'b', start: 2, width: 2 },
                { id: 'c', start: 4, width: 2 }
            ] };
            const before = JSON.stringify(rail);
            const placement = findInsertionPlacement(rail, 2, 2);
            return placement.start === 2
                && JSON.stringify(placement.shifts) === JSON.stringify([{ id: 'b', start: 4 }, { id: 'c', start: 6 }])
                && JSON.stringify(rail) === before;
        }
    },
    {
        name: 'rejected insertion leaves every device unchanged',
        run: () => {
            const rail = { id: 'full', slots: 6, devices: [
                { id: 'a', start: 0, width: 2 },
                { id: 'b', start: 2, width: 2 },
                { id: 'c', start: 4, width: 2 }
            ] };
            const before = JSON.stringify(rail);
            return findInsertionPlacement(rail, 1, 2) === null
                && resolveDeviceMovePlacement(rail, 'outside', 2, 0, 'another-rail') === null
                && JSON.stringify(rail) === before;
        }
    },
    {
        name: 'reordering a full rail preserves all device widths',
        run: () => {
            const rail = { id: 'full', slots: 6, devices: [
                { id: 'a', start: 0, width: 2 },
                { id: 'b', start: 2, width: 2 },
                { id: 'c', start: 4, width: 2 }
            ] };
            const placement = resolveDeviceMovePlacement(rail, 'a', 2, 4, 'full');
            return placement.start === 4
                && JSON.stringify(placement.shifts) === JSON.stringify([{ id: 'b', start: 0 }, { id: 'c', start: 2 }])
                && rail.devices.length === 3 && rail.devices.every(device => device.width === 2);
        }
    },
    {
        name: 'right resize stops at available capacity and shifts neighbours',
        run: () => {
            const rail = { slots: 8, devices: [
                { id: 'a', start: 0, width: 2 },
                { id: 'b', start: 2, width: 2 },
                { id: 'c', start: 4, width: 2 }
            ] };
            return applyResizeLayout(rail, 'a', 8) === 4
                && rail.devices[0].width === 4
                && rail.devices[1].start === 4
                && rail.devices[2].start === 6;
        }
    },
    {
        name: 'left resize preserves the right edge and keeps neighbours inside the rail',
        run: () => {
            const rail = { slots: 8, devices: [{ id: 'a', start: 2, width: 2 }, { id: 'b', start: 4, width: 2 }] };
            const result = applyLeftResizeLayout(rail, 'b', 0);
            return result.start === 2 && result.width === 4
                && rail.devices[0].start === 0 && rail.devices[1].start + rail.devices[1].width === 6;
        }
    },
    {
        name: 'resizing an unknown device does not change the layout',
        run: () => {
            const rail = { slots: 4, devices: [{ id: 'a', start: 0, width: 2 }] };
            const before = JSON.stringify(rail);
            return applyResizeLayout(rail, 'missing', 4) === null
                && applyLeftResizeLayout(rail, 'missing', 0) === null && JSON.stringify(rail) === before;
        }
    },
    {
        name: 'wires reject missing and self endpoints but accept terminals',
        run: () => {
            const count = state.project.wires.length;
            return createWireBetween('a', 'a') === false
                && createWireBetween('a', 'missing') === false
                && state.project.wires.length === count
                && createWireBetween('a', 'terminal') === true
                && state.project.wires.length === count + 1;
        }
    },
    {
        name: 'deleting a device removes its wires while preserving consumers and other wires',
        run: () => {
            deleteDevice('a');
            return !findDevice('a') && Boolean(findDevice('b'))
                && state.project.wires.length === 1 && state.project.wires[0].id === 'bt'
                && state.project.consumers.length === 1 && state.project.terminals.top.length === 1;
        }
    },
    {
        name: 'deleting a terminal preserves device-to-device wires',
        run: () => {
            deleteTerminal('terminal');
            return !findTerminal('terminal') && state.project.rails[0].devices.length === 2
                && state.project.wires.length === 1 && state.project.wires[0].id === 'ab';
        }
    },
    {
        name: 'reassigning a consumer removes its previous device link',
        run: () => {
            linkConsumerToDevice('consumer', 'b');
            return findDevice('a').device.consumerIds.length === 0
                && JSON.stringify(findDevice('b').device.consumerIds) === JSON.stringify(['consumer']);
        }
    },
    {
        name: 'undo restores a deleted device and all of its connections',
        run: () => {
            deleteDevice('a');
            restoreHistory(-1);
            return Boolean(findDevice('a')) && state.project.wires.length === 3
                && JSON.stringify(findDevice('a').device.consumerIds) === JSON.stringify(['consumer']);
        }
    }
];

module.exports = { project, scenarios };
