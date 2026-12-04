// Сравнение на одном синтетическом щите; числа включают синхронный расчёт разметки.
module.exports = async function benchmark(evaluate) {
    const result = await evaluate(`(() => {
        const initialSearchIndexSize = mdiIconSearchIndex.size;
        const rails = [];
        const consumers = [];
        const wires = [];
        for (let row = 0; row < 12; row++) {
            const devices = [];
            for (let column = 0; column < 9; column++) {
                const id = 'device-' + row + '-' + column;
                const consumerId = 'consumer-' + row + '-' + column;
                devices.push({id, title:'Автомат ' + row + '-' + column, subtitle:'Описание оборудования', width:2, start:column*2, consumerIds:[consumerId], icon:'mdi-zodiac-virgo'});
                consumers.push({id:consumerId, name:'Освещение ' + row + '-' + column, section:'Раздел ' + row, power:100});
                if (column) wires.push({id:'wire-' + row + '-' + column, fromDeviceId:devices[column-1].id, toDeviceId:id});
            }
            rails.push({id:'rail-' + row, slots:18, devices});
        }
        state.project = normalizeProject({rails, consumers, wires});
        state.history = [];
        state.historyIndex = -1;
        recordHistory();
        render();
        const measure = run => {
            run();
            const values=[];
            for (let round=0; round<5; round++) {
                const start=performance.now();
                run();
                values.push(performance.now()-start);
            }
            values.sort((a,b)=>a-b);
            return Number(values[2].toFixed(2));
        };
        let checksum=0;
        const icon=mdiIcons.at(-1);
        const iconMs=measure(()=>{for(let i=0;i<10000;i++) checksum+=normalizeIconName(icon).length;});
        const lookupMs=measure(()=>{for(let i=0;i<10000;i++) {checksum+=findDeviceByConsumer('consumer-11-8').device.id.length;checksum+=findDevice('device-11-8').device.id.length;}});
        let note=0;
        const noteEditMs=measure(()=>{state.project.notes='Правка '+(++note);recordHistory();render();void els.rails.offsetHeight;});
        const unchangedRenderMs=measure(()=>{render();void els.rails.offsetHeight;});
        return {devices:108, consumers:108, wires:wires.length, initialSearchIndexSize, checksum, icon10000Ms:iconMs, lookup10000Ms:lookupMs, noteEditMs, unchangedRenderMs};
    })()`);
    console.log(JSON.stringify(result, null, 2));
};
