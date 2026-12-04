(function (root) {
    'use strict';

    const VERSION = 1;
    const MAX_TEXT_SIZE = 5 * 1024 * 1024;

    function prepareImport(text) {
        if (typeof text !== 'string' || text.length > MAX_TEXT_SIZE || new TextEncoder().encode(text).byteLength > MAX_TEXT_SIZE) {
            throw new Error('Размер конфигурации не должен превышать 5 МБ.');
        }
        const parsed = JSON.parse(text);
        const object = (value, label) => {
            if (!value || typeof value !== 'object' || Array.isArray(value)) {
                throw new Error(`${label}: ожидается объект.`);
            }
            return value;
        };
        const source = Array.isArray(parsed) ? { rails: parsed } : object(parsed, 'Конфигурация');
        const project = source.project === undefined ? source : object(source.project, 'Проект');
        for (const version of [source.schemaVersion, project.schemaVersion]) {
            if (version !== undefined && version !== VERSION) {
                throw new Error('Версия конфигурации не поддерживается.');
            }
        }
        const list = (value, label, max) => {
            if (!Array.isArray(value) || value.length > max) {
                throw new Error(`${label}: ожидается массив, не более ${max} элементов.`);
            }
            return value;
        };
        const string = (value, label, max = 10000) => {
            if (value !== undefined && (typeof value !== 'string' || value.length > max)) {
                throw new Error(`${label}: ожидается строка, не более ${max} символов.`);
            }
        };
        const integer = (value, label, min, max) => {
            if (!Number.isSafeInteger(value) || value < min || value > max) {
                throw new Error(`${label}: ожидается целое число от ${min} до ${max}.`);
            }
            return value;
        };
        const ids = new Set();
        const identify = (item, label) => {
            if (item.id === undefined || item.id === null || item.id === '') {
                item.id = root.crypto?.randomUUID?.() || `id-${Date.now()}-${Math.random().toString(36).slice(2)}`;
            }
            if (typeof item.id !== 'string' || !/^[a-zA-Z0-9][a-zA-Z0-9_.:-]{0,127}$/.test(item.id)) {
                throw new Error(`${label}: недопустимый идентификатор.`);
            }
            if (ids.has(item.id)) throw new Error(`${label}: повторяющийся идентификатор ${item.id}.`);
            ids.add(item.id);
        };
        const positionItems = (items, slots, label) => {
            list(items, label, 1000);
            const occupied = new Set();
            let cursor = 0;
            for (const item of items) {
                object(item, label);
                identify(item, label);
                item.width = integer(item.width ?? 1, `${label}, ширина`, 1, slots);
                item.start = integer(item.start ?? cursor, `${label}, позиция`, 0, slots - 1);
                if (item.start + item.width > slots) throw new Error(`${label}: оборудование выходит за границы ряда.`);
                for (let slot = item.start; slot < item.start + item.width; slot++) {
                    if (occupied.has(slot)) throw new Error(`${label}: оборудование перекрывает соседнее устройство.`);
                    occupied.add(slot);
                }
                cursor = item.start + item.width;
            }
        };
        const rails = list(project.rails, 'Ряды', 100);
        if (!rails.length) throw new Error('Добавьте хотя бы один ряд.');
        const endpoints = new Set();
        const equipmentNumbers = new Set();
        for (const rail of rails) {
            object(rail, 'Ряд');
            identify(rail, 'Ряд');
            string(rail.name, 'Название ряда');
            rail.slots = integer(rail.slots ?? 18, 'Число модулей в ряду', 4, 18);
            rail.devices ??= [];
            positionItems(rail.devices, rail.slots, 'Устройство');
            for (const device of rail.devices) {
                string(device.title, 'Название устройства');
                string(device.subtitle, 'Описание устройства');
                string(device.icon, 'Значок');
                string(device.color, 'Цвет');
                if (device.phases !== undefined && typeof device.phases !== 'string' && !Array.isArray(device.phases)) {
                    throw new Error('Фазы: ожидается строка или массив.');
                }
                const number = device.number;
                if (number !== undefined && number !== null && number !== '') {
                    integer(number, 'Номер оборудования', 1, Number.MAX_SAFE_INTEGER);
                    if (equipmentNumbers.has(number)) throw new Error('Номер оборудования уже используется.');
                    equipmentNumbers.add(number);
                }
                endpoints.add(device.id);
            }
        }
        const consumers = list(project.consumers ?? [], 'Потребители', 10000);
        for (const consumer of consumers) {
            object(consumer, 'Потребитель');
            identify(consumer, 'Потребитель');
            string(consumer.name, 'Название потребителя');
            if (!consumer.name?.trim()) throw new Error('Укажите название потребителя.');
            string(consumer.section, 'Раздел потребителя');
            if (consumer.power !== undefined && (typeof consumer.power !== 'number' || !Number.isFinite(consumer.power) || consumer.power < 0)) {
                throw new Error('Мощность должна быть конечным неотрицательным числом.');
            }
        }
        const consumerIds = new Set(consumers.map(consumer => consumer.id));
        for (const rail of rails) {
            for (const device of rail.devices) {
                const refs = device.consumerIds ?? [];
                const values = typeof refs === 'string' ? refs.split(/[,\s]+/).filter(Boolean) : list(refs, 'Связи потребителей', 10000);
                if (values.some(id => typeof id !== 'string' || !consumerIds.has(id))) {
                    throw new Error('Устройство ссылается на неизвестного потребителя.');
                }
            }
        }
        const terminals = object(project.terminals ?? {}, 'Клеммники');
        for (const row of ['top', 'bottom']) {
            terminals[row] ??= [];
            positionItems(terminals[row], 18, 'Клеммник');
            for (const terminal of terminals[row]) {
                string(terminal.type, 'Тип клеммника');
                endpoints.add(terminal.id);
            }
        }
        const point = (value, limit) => {
            object(value, 'Точка провода');
            for (const coordinate of ['dx', 'dy']) {
                if (value[coordinate] !== undefined && (typeof value[coordinate] !== 'number' || !Number.isFinite(value[coordinate]))) {
                    throw new Error('Координаты провода должны быть конечными числами.');
                }
                if (Math.abs(value[coordinate] ?? 0) > limit) throw new Error('Координаты провода выходят за допустимые границы.');
            }
        };
        const wires = list(project.wires ?? project.connections ?? [], 'Провода', 20000);
        for (const wire of wires) {
            object(wire, 'Провод');
            identify(wire, 'Провод');
            if (!endpoints.has(wire.fromDeviceId) || !endpoints.has(wire.toDeviceId) || wire.fromDeviceId === wire.toDeviceId) {
                throw new Error('Провод должен соединять два разных существующих устройства или клеммника.');
            }
            string(wire.color, 'Цвет провода');
            if (wire.from !== undefined) point(wire.from, 240);
            if (wire.to !== undefined) point(wire.to, 240);
            if (wire.shape !== undefined && wire.shape !== null) point(wire.shape, 1800);
            for (const bend of list(wire.bends ?? [], 'Изломы провода', 12)) point(bend, 1800);
        }
        string(project.notes, 'Заметки', 100000);
        return { schemaVersion: VERSION, rails, terminals, consumers, wires, notes: project.notes ?? '' };
    }

    const api = Object.freeze({ VERSION, MAX_TEXT_SIZE, prepareImport });
    root.DinFormat = api;
    if (typeof module !== 'undefined') module.exports = api;
})(globalThis);
