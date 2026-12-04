    const STORAGE_KEY = 'din-sticker-studio-draft-v1';
    const LOCK_STORAGE_KEY = STORAGE_KEY + '-lock';
    const THEME_STORAGE_KEY = STORAGE_KEY + '-theme';
    const COLLAPSED_CONSUMER_SECTIONS_KEY = STORAGE_KEY + '-collapsed-consumer-sections';
    const LABEL_HEIGHT_STORAGE_KEY = STORAGE_KEY + '-label-height';
    const LABEL_FONT_STORAGE_KEY = STORAGE_KEY + '-label-font';
    const LABEL_FONT_WEIGHT_STORAGE_KEY = STORAGE_KEY + '-label-font-weight';
    const LABEL_ICON_PLACEMENT_STORAGE_KEY = STORAGE_KEY + '-label-icon-placement';
    const LABEL_CORNER_STYLE_STORAGE_KEY = STORAGE_KEY + '-label-corner-style';
    const LABEL_FONT_STACKS = Object.freeze({
      manrope: 'Manrope, "Segoe UI", Arial, sans-serif',
      roboto: 'Roboto, "Segoe UI", Arial, sans-serif',
      'pt-sans': '"PT Sans", "Segoe UI", Arial, sans-serif',
      'pt-serif': '"PT Serif", Georgia, serif',
      scada: 'Scada, "Segoe UI", Arial, sans-serif'
    });
    const LABEL_FONT_WEIGHTS = Object.freeze([400, 600, 700]);
    const LABEL_ICON_PLACEMENTS = Object.freeze(['top', 'top-background', 'background', 'hidden']);
    const LABEL_CORNER_STYLES = Object.freeze(['all', 'bottom', 'straight']);
    const MISTRAL_ROWS = 4;
    const MISTRAL_SLOTS_PER_ROW = 18;
    const MISTRAL_TOTAL_MODULES = MISTRAL_ROWS * MISTRAL_SLOTS_PER_ROW;
    const MIN_WIRE_BEND_SEGMENT_LENGTH = 64;
    const WIRE_GRID_X = 8;
    const WIRE_GRID_Y = 8;
    const WIRE_SELECTION_RADIUS = 16;
    const WIRE_SELECTION_NEAR_CLICK_RADIUS = 24;
    const WIRE_SELECTION_CYCLE_TIMEOUT = 3000;
    const WIRE_LAYER_BLEED = 64;
    const TERMINAL_ROWS = ['top', 'bottom'];
    const TERMINAL_TYPES = ['N', 'PE'];
    const PHASE_COLORS = {
      L1: 'var(--phase-l1)',
      L2: 'var(--phase-l2)',
      L3: 'var(--phase-l3)'
    };
    const DEVICE_COLORS = [
      '#F44336',
      '#E91E63',
      '#9C27B0',
      '#673AB7',
      '#3F51B5',
      '#2196F3',
      '#03A9F4',
      '#00BCD4',
      '#009688',
      '#4CAF50',
      '#8BC34A',
      '#CDDC39',
      '#FFEB3B',
      '#FFC107',
      '#FF9800',
      '#FF5722',
      '#795548',
      '#9E9E9E',
      '#607D8B',
      '#36454F'
    ];
    const DEFAULT_DEVICE_COLOR = '#03A9F4';
    const DEFAULT_DEVICE_ICON = 'mdi-flash';
    const WIRE_COLORS = {
      L1: '#8A5E3C',
      L2: '#2F3338',
      L3: '#7D858E',
      N: '#2563EB',
      PE: '#16A34A'
    };
    const DEFAULT_WIRE_COLOR = 'L1';
    const MDI_NAME_MAP = {
      lightning: 'mdi-lightning-bolt',
      lightningOutline: 'mdi-lightning-bolt-outline',
      lightningCircle: 'mdi-lightning-bolt-circle',
      flash: 'mdi-flash',
      flashOutline: 'mdi-flash-outline',
      lightbulb: 'mdi-lightbulb',
      lightbulbOn: 'mdi-lightbulb-on-outline',
      lightSwitch: 'mdi-light-switch',
      lightSwitchOff: 'mdi-light-switch-off',
      ceilingLight: 'mdi-ceiling-light',
      ledStrip: 'mdi-led-strip-variant',
      power: 'mdi-power',
      outlet: 'mdi-power-socket-eu',
      powerPlugOff: 'mdi-power-plug-off',
      powerPlugOffOutline: 'mdi-power-plug-off-outline',
      powerSocketUs: 'mdi-power-socket-us',
      powerSocketUk: 'mdi-power-socket-uk',
      powerSocketDe: 'mdi-power-socket-de',
      powerSocketFr: 'mdi-power-socket-fr',
      fan: 'mdi-fan',
      fanAuto: 'mdi-fan-auto',
      airConditioner: 'mdi-air-conditioner',
      heater: 'mdi-radiator',
      heatPump: 'mdi-heat-pump',
      water: 'mdi-water',
      waterAlert: 'mdi-water-alert',
      waterCheck: 'mdi-water-check',
      waterBoiler: 'mdi-water-boiler',
      pump: 'mdi-pump',
      camera: 'mdi-camera',
      cameraOff: 'mdi-camera-off',
      cameraWireless: 'mdi-camera-wireless',
      lock: 'mdi-lock',
      lockOpen: 'mdi-lock-open-outline',
      shield: 'mdi-shield',
      shieldCheck: 'mdi-shield-check',
      shieldAlert: 'mdi-shield-alert',
      router: 'mdi-router-wireless',
      routerNetwork: 'mdi-router-network',
      wifi: 'mdi-wifi',
      wifiStrength: 'mdi-wifi-strength-4',
      accessPoint: 'mdi-access-point',
      accessPointNetwork: 'mdi-access-point-network',
      lan: 'mdi-lan',
      lanConnect: 'mdi-lan-connect',
      lanDisconnect: 'mdi-lan-disconnect',
      bell: 'mdi-bell',
      bellRing: 'mdi-bell-ring',
      fire: 'mdi-fire',
      fireAlert: 'mdi-fire-alert',
      snowflake: 'mdi-snowflake',
      smokeDetector: 'mdi-smoke-detector',
      smokeDetectorAlert: 'mdi-smoke-detector-alert',
      garage: 'mdi-garage',
      gate: 'mdi-gate',
      socket: 'mdi-power-socket',
      plug: 'mdi-power-plug',
      battery: 'mdi-battery',
      batteryCharging: 'mdi-battery-charging',
      batteryHigh: 'mdi-battery-high',
      batteryMedium: 'mdi-battery-medium',
      batteryLow: 'mdi-battery-low',
      solar: 'mdi-solar-panel',
      solarPower: 'mdi-solar-power',
      meter: 'mdi-gauge',
      meterElectric: 'mdi-meter-electric',
      meterElectricOutline: 'mdi-meter-electric-outline',
      thermometer: 'mdi-thermometer',
      thermostatBox: 'mdi-thermostat-box',
      sunThermometer: 'mdi-sun-thermometer',
      key: 'mdi-key',
      alarm: 'mdi-alarm',
      alarmLight: 'mdi-alarm-light',
      cctv: 'mdi-cctv',
      speaker: 'mdi-speaker',
      speakerWireless: 'mdi-speaker-wireless',
      ethernet: 'mdi-ethernet',
      ethernetCable: 'mdi-ethernet-cable',
      chip: 'mdi-chip',
      chipOutline: 'mdi-chip-outline',
      circuitBreaker: 'mdi-circuit-breaker',
      sineWave: 'mdi-sine-wave',
      currentAc: 'mdi-current-ac',
      currentDc: 'mdi-current-dc',
      phase: 'mdi-phase',
      cosi: 'mdi-cosine-wave',
      pulse: 'mdi-pulse',
      timeline: 'mdi-chart-timeline-variant',
      chartBellCurve: 'mdi-chart-bell-curve',
      home: 'mdi-home',
      homeBattery: 'mdi-home-battery',
      homeLightningBolt: 'mdi-home-lightning-bolt',
      homeThermometer: 'mdi-home-thermometer',
      homeFlood: 'mdi-home-flood',
      homeLock: 'mdi-home-lock',
      kitchen: 'mdi-silverware-fork-knife',
      pool: 'mdi-pool',
      garageOpen: 'mdi-garage-open',
      server: 'mdi-server',
      nas: 'mdi-nas',
      database: 'mdi-database',
      databaseLock: 'mdi-database-lock',
      databaseCog: 'mdi-database-cog',
      plusBox: 'mdi-plus-box',
      switchIcon: 'mdi-toggle-switch',
      toggleSwitchVariant: 'mdi-toggle-switch-variant',
      toggleSwitchOff: 'mdi-toggle-switch-off-outline',
      buttonCursor: 'mdi-button-cursor',
      dipSwitch: 'mdi-dip-switch',
      ground: 'mdi-ground',
      pipe: 'mdi-pipe',
      pipeValve: 'mdi-pipe-valve',
      pipeLeak: 'mdi-pipe-leak',
      valve: 'mdi-valve',
      connection: 'mdi-connection',
      connectionType: 'mdi-connection-type',
      transmissionTower: 'mdi-transmission-tower',
      generator: 'mdi-generator-stationary',
      towerFire: 'mdi-transmission-tower-off',
      electricSwitch: 'mdi-electric-switch',
      fuse: 'mdi-fuse',
      relay: 'mdi-relay',
      contactlessPayment: 'mdi-contactless-payment',
      powerCycle: 'mdi-power-cycle',
      powerStandby: 'mdi-power-standby',
      powerSettings: 'mdi-power-settings',
      wrenchCog: 'mdi-wrench-cog',
      tools: 'mdi-tools',
      toolbox: 'mdi-toolbox-outline',
      cog: 'mdi-cog-outline',
      cogRefresh: 'mdi-cog-refresh-outline',
      cogTransfer: 'mdi-cog-transfer-outline',
      tune: 'mdi-tune-variant',
      progressWrench: 'mdi-progress-wrench',
      timerCog: 'mdi-timer-cog-outline',
      timerMarker: 'mdi-timer-marker-outline',
      playBox: 'mdi-play-box-outline',
      stopBox: 'mdi-stop-box-outline',
      recordCircle: 'mdi-record-circle-outline',
      pauseCircle: 'mdi-pause-circle-outline',
      arrowSplitVertical: 'mdi-arrow-split-vertical',
      swapHorizontal: 'mdi-swap-horizontal',
      importIcon: 'mdi-import',
      exportIcon: 'mdi-export',
      loginVariant: 'mdi-login-variant',
      logoutVariant: 'mdi-logout-variant',
      motionSensor: 'mdi-motion-sensor',
      motionSensorOff: 'mdi-motion-sensor-off',
      eye: 'mdi-eye-outline',
      eyeOff: 'mdi-eye-off-outline',
      radar: 'mdi-radar',
      radarOff: 'mdi-radar-off',
      waveform: 'mdi-waveform',
      chartBox: 'mdi-chart-box-outline',
      chartLine: 'mdi-chart-line',
      chartHistogram: 'mdi-chart-histogram',
      chartScatter: 'mdi-chart-scatter-plot',
      information: 'mdi-information-outline',
      alertOutline: 'mdi-alert-outline',
      checkCircle: 'mdi-check-circle-outline',
      closeCircle: 'mdi-close-circle-outline',
      helpCircle: 'mdi-help-circle-outline',
      car: 'mdi-car',
      carElectric: 'mdi-car-electric',
      ev: 'mdi-ev-station',
      evPlug: 'mdi-ev-plug-type2',
      evConnector: 'mdi-ev-plug-ccs1',
      evConnector2: 'mdi-ev-plug-chademo',
      label: 'mdi-label-outline'
    };
    const FALLBACK_MDI_ICONS = Array.from(new Set(Object.values(MDI_NAME_MAP))).sort();
    const mdiIcons = Array.isArray(window.ALL_MDI_ICONS) && window.ALL_MDI_ICONS.length
      ? [...window.ALL_MDI_ICONS]
      : [...FALLBACK_MDI_ICONS];
    const mdiIconNames = new Set(mdiIcons);
    const MDI_RU_TOKEN_MAP = {
      access: ['доступ'],
      account: ['аккаунт', 'учетная запись', 'учетка', 'пользователь', 'профиль'],
      alert: ['тревога', 'предупреждение', 'авария', 'ошибка'],
      alarm: ['сигнализация', 'тревога', 'сирена'],
      arrow: ['стрелка', 'направление'],
      auto: ['авто', 'автоматически', 'автоматический'],
      battery: ['батарея', 'аккумулятор'],
      bell: ['звонок', 'колокол', 'уведомление'],
      bolt: ['молния', 'электропитание', 'электричество'],
      box: ['блок', 'коробка'],
      breaker: ['автомат', 'автоматический выключатель'],
      button: ['кнопка'],
      camera: ['камера', 'видеокамера'],
      card: ['карта'],
      car: ['автомобиль', 'машина'],
      check: ['проверка', 'галочка', 'подтверждение'],
      chip: ['чип', 'микросхема'],
      circle: ['круг'],
      circuit: ['цепь', 'контур', 'электрическая цепь'],
      close: ['закрыть', 'закрытие', 'крест'],
      cog: ['шестерня', 'настройка'],
      connection: ['соединение', 'подключение', 'связь'],
      current: ['ток'],
      database: ['база данных', 'бд'],
      dc: ['постоянный ток'],
      electric: ['электрический', 'электрика', 'электро'],
      electricity: ['электричество', 'электро'],
      ethernet: ['ethernet', 'эзернет', 'сетевой кабель'],
      export: ['экспорт', 'выгрузка'],
      eye: ['глаз', 'просмотр', 'видимость'],
      fan: ['вентилятор'],
      fire: ['огонь', 'пожар'],
      flash: ['вспышка', 'молния'],
      flood: ['затопление', 'потоп'],
      fuse: ['предохранитель'],
      garage: ['гараж'],
      gauge: ['датчик', 'индикатор', 'измеритель'],
      generator: ['генератор'],
      ground: ['земля', 'заземление'],
      heat: ['нагрев', 'тепло'],
      heater: ['обогреватель', 'нагреватель'],
      home: ['дом', 'жилье'],
      import: ['импорт', 'загрузка'],
      key: ['ключ'],
      label: ['этикетка', 'метка', 'ярлык'],
      lan: ['lan', 'локальная сеть'],
      leak: ['утечка'],
      led: ['led', 'светодиод'],
      light: ['свет', 'лампа', 'освещение'],
      lightning: ['молния', 'разряд', 'электричество'],
      line: ['линия'],
      lock: ['замок', 'блокировка', 'защита'],
      marker: ['маркер', 'метка'],
      meter: ['счетчик', 'измеритель', 'метр'],
      minus: ['минус', 'убрать', 'уменьшить'],
      motion: ['движение'],
      network: ['сеть', 'сетевой'],
      off: ['выкл', 'отключено', 'выключено', 'отключить'],
      on: ['вкл', 'включено', 'включить'],
      open: ['открыть', 'открыто'],
      outline: ['контур', 'обводка'],
      phase: ['фаза'],
      pipe: ['труба'],
      plug: ['вилка', 'штекер', 'разъем'],
      plus: ['плюс', 'добавить'],
      point: ['точка'],
      power: ['питание', 'энергия', 'мощность', 'электропитание'],
      pump: ['насос'],
      radar: ['радар'],
      relay: ['реле'],
      remove: ['удалить', 'убрать'],
      router: ['роутер', 'маршрутизатор'],
      search: ['поиск', 'найти'],
      server: ['сервер'],
      settings: ['настройки'],
      shield: ['щит', 'защита'],
      smoke: ['дым'],
      socket: ['розетка', 'гнездо'],
      solar: ['солнечный', 'солнце'],
      speaker: ['динамик', 'колонка'],
      split: ['разделение'],
      station: ['станция'],
      switch: ['переключатель', 'выключатель', 'коммутатор', 'рубильник'],
      sync: ['синхронизация'],
      thermometer: ['термометр', 'температура'],
      thermostat: ['термостат'],
      timer: ['таймер'],
      toggle: ['тумблер', 'переключатель'],
      toolbox: ['ящик с инструментами'],
      tools: ['инструменты'],
      tower: ['башня', 'опора'],
      transmission: ['передача', 'линия передачи', 'линия электропередачи'],
      up: ['вверх', 'верх'],
      down: ['вниз', 'низ'],
      left: ['влево', 'лево'],
      right: ['вправо', 'право'],
      horizontal: ['горизонтальный', 'по горизонтали'],
      vertical: ['вертикальный', 'по вертикали'],
      download: ['скачать', 'загрузка'],
      upload: ['загрузить', 'отправка'],
      refresh: ['обновить', 'обновление'],
      edit: ['редактировать', 'изменить'],
      delete: ['удалить'],
      file: ['файл', 'документ'],
      folder: ['папка', 'каталог'],
      folderOpen: ['открытая папка'],
      text: ['текст'],
      image: ['изображение', 'картинка'],
      video: ['видео'],
      phone: ['телефон'],
      email: ['почта', 'email'],
      mail: ['почта', 'письмо'],
      message: ['сообщение'],
      cloud: ['облако'],
      chart: ['график', 'диаграмма'],
      chartLine: ['линейный график'],
      chartBar: ['столбчатая диаграмма'],
      table: ['таблица'],
      calendar: ['календарь'],
      clock: ['часы', 'время'],
      history: ['история'],
      filter: ['фильтр'],
      view: ['вид', 'просмотр'],
      menu: ['меню'],
      grid: ['сетка'],
      list: ['список'],
      star: ['звезда', 'избранное'],
      heart: ['сердце', 'избранное'],
      map: ['карта'],
      location: ['местоположение', 'локация'],
      printer: ['принтер', 'печать'],
      pdf: ['pdf', 'пдф'],
      usb: ['usb', 'юсб'],
      web: ['веб', 'сайт'],
      help: ['помощь'],
      information: ['информация'],
      question: ['вопрос'],
      warning: ['предупреждение'],
      security: ['безопасность'],
      monitor: ['монитор', 'экран'],
      cpu: ['процессор', 'cpu'],
      memory: ['память'],
      harddisk: ['диск', 'накопитель'],
      sd: ['sd', 'карта памяти'],
      radio: ['радио'],
      bluetooth: ['bluetooth', 'блютуз'],
      zigbee: ['zigbee', 'зигби'],
      z: ['z'],
      valve: ['клапан', 'вентиль'],
      variant: ['вариант'],
      water: ['вода'],
      wave: ['волна'],
      wifi: ['wifi', 'wi-fi', 'вайфай', 'беспроводной'],
      wireless: ['беспроводной'],
      wrench: ['ключ', 'инструмент']
    };
    const MDI_RU_ICON_MAP = {
      'mdi-circuit-breaker': ['автомат', 'автоматический выключатель', 'автомат защиты'],
      'mdi-electric-switch': ['выключатель', 'переключатель', 'рубильник'],
      'mdi-toggle-switch': ['тумблер', 'переключатель', 'выключатель'],
      'mdi-toggle-switch-variant': ['тумблер', 'переключатель', 'выключатель'],
      'mdi-toggle-switch-off-outline': ['выключено', 'отключенный переключатель'],
      'mdi-fuse': ['предохранитель', 'плавкая вставка'],
      'mdi-relay': ['реле', 'релейный модуль'],
      'mdi-lightning-bolt': ['молния', 'электричество', 'питание'],
      'mdi-lightning-bolt-outline': ['молния', 'электричество', 'питание'],
      'mdi-power': ['питание', 'энергия', 'включение'],
      'mdi-power-plug': ['вилка питания', 'питание'],
      'mdi-power-socket': ['розетка', 'питание'],
      'mdi-power-socket-eu': ['розетка', 'евро розетка', 'питание'],
      'mdi-meter-electric': ['электросчетчик', 'счетчик', 'измеритель'],
      'mdi-meter-electric-outline': ['электросчетчик', 'счетчик', 'измеритель'],
      'mdi-current-ac': ['переменный ток', 'ac'],
      'mdi-current-dc': ['постоянный ток', 'dc'],
      'mdi-access-point': ['точка доступа'],
      'mdi-access-point-network': ['сетевая точка доступа', 'сеть'],
      'mdi-router-wireless': ['роутер', 'маршрутизатор', 'wifi'],
      'mdi-router-network': ['маршрутизатор', 'сеть'],
      'mdi-wifi': ['wifi', 'вайфай', 'беспроводная сеть'],
      'mdi-ethernet': ['ethernet', 'сетевой порт', 'сеть'],
      'mdi-ethernet-cable': ['сетевой кабель', 'ethernet'],
      'mdi-server': ['сервер'],
      'mdi-database': ['база данных', 'сервер данных'],
      'mdi-shield': ['защита', 'щит'],
      'mdi-shield-check': ['защита', 'безопасность'],
      'mdi-lock': ['замок', 'блокировка'],
      'mdi-lock-open-outline': ['открытый замок', 'разблокировано'],
      'mdi-water': ['вода'],
      'mdi-water-alert': ['авария воды', 'протечка'],
      'mdi-pump': ['насос'],
      'mdi-valve': ['клапан', 'вентиль'],
      'mdi-pipe-valve': ['клапан', 'вентиль', 'трубопровод'],
      'mdi-generator-stationary': ['генератор'],
      'mdi-transmission-tower': ['лэп', 'линия электропередачи', 'опора'],
      'mdi-transmission-tower-off': ['отключенная лэп', 'опора']
    };
    const MDI_VALUE_ALIASES = Object.entries(MDI_NAME_MAP).reduce((acc, [alias, name]) => {
      (acc[name] ||= []).push(alias);
      return acc;
    }, {});
    const mdiIconSearchIndex = new Map();
    const ICON_RENDER_BATCH = 180;
    const ICON_FILTER_CACHE_LIMIT = 100;
    let mdiSearchReady = false;
    const iconFilterCache = new Map();
    let lastRenderedIconQuery = '';
    let lastRenderedSelectedIcon = '';
    let lastRenderedIconListKey = '';
    let iconGridObserver = null;
    let iconRenderState = null;

    const state = {
      selectedIcon: DEFAULT_DEVICE_ICON,
      editingId: null,
      editingRailId: null,
      pendingDeleteId: null,
      pendingDeleteType: null,
      contextId: null,
      editingConsumerId: null,
      consumerContextId: null,
      terminalContextId: null,
      draggingConsumerId: null,
      draggingConsumerSection: null,
      collapsedConsumerSections: new Set(),
      pendingPlacement: null,
      configLocked: false,
      theme: 'light',
      wiresVisible: true,
      phaseFilter: null,
      wireMode: false,
      wireColor: DEFAULT_WIRE_COLOR,
      pendingWireDeviceId: null,
      selectedWireId: null,
      hoveredWireId: null,
      selectedTerminalId: null,
      wireSelectionCycle: { ids: [], index: -1, x: 0, y: 0, time: 0 },
      lastWireBendAddedAt: 0,
      lastWireBendPointer: null,
      suppressWireClickUntil: 0,
      mobileView: 'board',
      activePage: 'board',
      labelHeight: 45,
      labelFont: 'manrope',
      labelFontWeight: 400,
      labelIconPlacement: 'top',
      labelCornerStyle: 'straight',
      history: [],
      historyIndex: -1,
      toastTimer: 0,
      exportDownloadUrl: null,
      exportFormat: 'json',
      boardScreenshotDownloadUrl: null,
      project: createProject()
    };

    const els = {
      topbar: document.querySelector('.topbar'),
      pageTabs: Array.from(document.querySelectorAll('[data-page-tab]')),
      boardWorkspace: document.getElementById('boardWorkspace'),
      labelsWorkspace: document.getElementById('labelsWorkspace'),
      labelHeight: document.getElementById('labelHeight'),
      labelFont: document.getElementById('labelFont'),
      labelFontWeight: document.getElementById('labelFontWeight'),
      labelIconPlacement: document.getElementById('labelIconPlacement'),
      labelCornerStyle: document.getElementById('labelCornerStyle'),
      printLabels: document.getElementById('printLabels'),
      labelSheet: document.getElementById('labelSheet'),
      canvasWrap: document.querySelector('.canvas-wrap'),
      mobileViewTabs: document.getElementById('mobileViewTabs'),
      rails: document.getElementById('rails'),
      targetRail: document.getElementById('targetRail'),
      deviceTitle: document.getElementById('deviceTitle'),
      deviceNumber: document.getElementById('deviceNumber'),
      deviceSubtitle: document.getElementById('deviceSubtitle'),
      deviceWidth: document.getElementById('deviceWidth'),
      devicePhaseInputs: Array.from(document.querySelectorAll('[data-device-phase]')),
      deviceConsumerList: document.getElementById('deviceConsumerList'),
      deviceColor: document.getElementById('deviceColor'),
      deviceColorPreview: document.getElementById('deviceColorPreview'),
      deviceColorPopover: document.getElementById('deviceColorPopover'),
      deviceColorPalette: document.getElementById('deviceColorPalette'),
      iconSearch: document.getElementById('iconSearch'),
      iconSearchPreview: document.getElementById('iconSearchPreview'),
      iconGrid: document.getElementById('iconGrid'),
      iconGridScroll: document.getElementById('iconGridScroll'),
      iconGridItems: document.getElementById('iconGridItems'),
      addDevice: document.getElementById('addDevice'),
      applyDevice: document.getElementById('applyDevice'),
      undoProject: document.getElementById('undoProject'),
      redoProject: document.getElementById('redoProject'),
      newProject: document.getElementById('newProject'),
      openNotes: document.getElementById('openNotes'),
      exportConfig: document.getElementById('exportConfig'),
      saveBoardScreenshot: document.getElementById('saveBoardScreenshot'),
      importConfig: document.getElementById('importConfig'),
      wireTools: document.querySelector('.wire-tools'),
      wireVisibilityToggle: document.getElementById('wireVisibilityToggle'),
      wireModeToggle: document.getElementById('wireModeToggle'),
      wireColorButtons: Array.from(document.querySelectorAll('[data-wire-color]')),
      themeToggle: document.getElementById('themeToggle'),
      lockToggle: document.getElementById('lockToggle'),
      toast: document.getElementById('toast'),
      deviceModal: document.getElementById('deviceModal'),
      railModal: document.getElementById('railModal'),
      consumerModal: document.getElementById('consumerModal'),
      deleteConfirmModal: document.getElementById('deleteConfirmModal'),
      clearConfirmModal: document.getElementById('clearConfirmModal'),
      notesModal: document.getElementById('notesModal'),
      notesUnsavedModal: document.getElementById('notesUnsavedModal'),
      exportModal: document.getElementById('exportModal'),
      boardScreenshotModal: document.getElementById('boardScreenshotModal'),
      importModal: document.getElementById('importModal'),
      deleteConfirmText: document.getElementById('deleteConfirmText'),
      importInfo: document.getElementById('importInfo'),
      exportPreview: document.getElementById('exportPreview'),
      exportOutput: document.getElementById('exportOutput'),
      exportFormatButtons: Array.from(document.querySelectorAll('[data-export-format]')),
      importInput: document.getElementById('importInput'),
      importFile: document.getElementById('importFile'),
      selectImportFile: document.getElementById('selectImportFile'),
      placementInfo: document.getElementById('placementInfo'),
      cancelModal: document.getElementById('cancelModal'),
      deleteDeviceModal: document.getElementById('deleteDeviceModal'),
      cancelDeleteConfirm: document.getElementById('cancelDeleteConfirm'),
      confirmDeleteConfirm: document.getElementById('confirmDeleteConfirm'),
      cancelClearConfirm: document.getElementById('cancelClearConfirm'),
      confirmClearConfirm: document.getElementById('confirmClearConfirm'),
      projectNotes: document.getElementById('projectNotes'),
      saveNotes: document.getElementById('saveNotes'),
      cancelNotes: document.getElementById('cancelNotes'),
      discardNotes: document.getElementById('discardNotes'),
      returnToNotes: document.getElementById('returnToNotes'),
      confirmSaveNotes: document.getElementById('confirmSaveNotes'),
      downloadExport: document.getElementById('downloadExport'),
      copyExport: document.getElementById('copyExport'),
      closeExport: document.getElementById('closeExport'),
      boardScreenshotFileName: document.getElementById('boardScreenshotFileName'),
      downloadBoardScreenshot: document.getElementById('downloadBoardScreenshot'),
      closeBoardScreenshot: document.getElementById('closeBoardScreenshot'),
      applyImport: document.getElementById('applyImport'),
      closeImport: document.getElementById('closeImport'),
      railNameInput: document.getElementById('railNameInput'),
      railSlotsInput: document.getElementById('railSlotsInput'),
      saveRailName: document.getElementById('saveRailName'),
      deleteRailModal: document.getElementById('deleteRailModal'),
      cancelRailModal: document.getElementById('cancelRailModal'),
      consumerSection: document.getElementById('consumerSection'),
      consumerSectionOptions: document.getElementById('consumerSectionOptions'),
      consumerName: document.getElementById('consumerName'),
      consumerPower: document.getElementById('consumerPower'),
      saveConsumer: document.getElementById('saveConsumer'),
      deleteConsumerModal: document.getElementById('deleteConsumerModal'),
      cancelConsumerModal: document.getElementById('cancelConsumerModal'),
      contextMenu: document.getElementById('contextMenu'),
      editFromMenu: document.getElementById('editFromMenu'),
      copyFromMenu: document.getElementById('copyFromMenu'),
      deleteFromMenu: document.getElementById('deleteFromMenu'),
      consumerContextMenu: document.getElementById('consumerContextMenu'),
      editConsumerFromMenu: document.getElementById('editConsumerFromMenu'),
      copyConsumerFromMenu: document.getElementById('copyConsumerFromMenu'),
      deleteConsumerFromMenu: document.getElementById('deleteConsumerFromMenu'),
      terminalContextMenu: document.getElementById('terminalContextMenu'),
      terminalTypeNFromMenu: document.getElementById('terminalTypeNFromMenu'),
      terminalTypePeFromMenu: document.getElementById('terminalTypePeFromMenu'),
      deleteTerminalFromMenu: document.getElementById('deleteTerminalFromMenu'),
      deviceTooltip: document.getElementById('deviceTooltip')
    };

    if (els.deviceColorPopover && els.deviceColorPopover.parentElement !== document.body) {
      document.body.appendChild(els.deviceColorPopover);
    }

    let autosavePaused = false;
    let damagedAutosave = null;
    let lastAutosave = null;
    let autosaveTimer = 0;
    let boardPreviewFrame = 0;
    let activePointerCancel = null;
    const storageNotice = document.getElementById('storageNotice');
    const storageNoticeText = document.getElementById('storageNoticeText');
    const downloadRecovery = document.getElementById('downloadRecovery');
    const resumeAutosave = document.getElementById('resumeAutosave');
    const storage = DinStorage.createStorage(() => window.localStorage, () => {
      showStorageNotice('Не удалось сохранить данные в браузере. Экспортируйте проект в JSON и проверьте свободное место и доступ к хранилищу.');
    });

    function showStorageNotice(message) {
      storageNoticeText.textContent = message;
      storageNotice.hidden = false;
      downloadRecovery.hidden = damagedAutosave === null;
      resumeAutosave.textContent = autosavePaused ? 'Возобновить автосохранение' : 'Повторить сохранение';
    }

    function scheduleAutosave() {
      clearTimeout(autosaveTimer);
      if (autosavePaused) return;
      autosaveTimer = setTimeout(flushAutosave, 250);
    }

    function flushAutosave(force = false) {
      clearTimeout(autosaveTimer);
      if (autosavePaused || activePointerCancel) return false;
      const serialized = preparedProject?.project === state.project
        ? preparedProject.snapshot
        : JSON.stringify(state.project);
      if (serialized === lastAutosave && force !== true) return true;
      if (lastAutosave !== null && !storage.write(STORAGE_KEY + '-backup', lastAutosave)) return false;
      if (!storage.write(STORAGE_KEY + '-autosave', serialized)) return false;
      lastAutosave = serialized;
      return true;
    }

    downloadRecovery.addEventListener('click', () => {
      if (damagedAutosave === null) return;
      const url = URL.createObjectURL(new Blob([damagedAutosave], { type: 'application/json' }));
      const link = document.createElement('a');
      link.href = url;
      link.download = 'din-autosave-recovery.json';
      link.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    });

    resumeAutosave.addEventListener('click', () => {
      if (damagedAutosave !== null) {
        if (!storage.write(STORAGE_KEY + '-recovery-' + uid(), damagedAutosave)) return;
      }
      autosavePaused = false;
      if (flushAutosave(true)) {
        damagedAutosave = null;
        storageNotice.hidden = true;
        setStatus('Автосохранение возобновлено.');
      }
    });
    window.addEventListener('pagehide', () => {
      if (activePointerCancel) activePointerCancel();
      flushAutosave();
    });
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'hidden') flushAutosave();
    });

    let boardElements = null;
    let boardSelectionKey = null;
    let boardSelectionRoot = null;

    function getBoardElements() {
      if (boardElements?.board?.isConnected && boardElements.board.parentElement === els.rails) return boardElements;
      const board = els.rails.querySelector('.board');
      const collect = attribute => new Map(Array.from(board?.querySelectorAll(`[${attribute}]`) || [], element => [element.getAttribute(attribute), element]));
      boardElements = {
        board,
        devices: collect('data-device'),
        terminals: collect('data-terminal'),
        terminalRows: collect('data-terminal-row'),
        zones: collect('data-occupied-zone'),
        phaseStrips: collect('data-phase-strip')
      };
      return boardElements;
    }

    function syncBoardSelection() {
      const elements = getBoardElements();
      const key = JSON.stringify([state.editingId, state.selectedTerminalId, state.phaseFilter, state.pendingWireDeviceId]);
      if (key === boardSelectionKey && elements.board === boardSelectionRoot) return;
      boardSelectionKey = key;
      boardSelectionRoot = elements.board;
      for (const [id, element] of elements.devices) {
        element.classList.toggle('selected', state.editingId === id);
        const device = findDevice(id)?.device;
        const filtered = Boolean(state.phaseFilter && device && !device.phases.includes(state.phaseFilter));
        element.classList.toggle('phase-filtered', filtered);
      }
      for (const [id, element] of elements.terminals) element.classList.toggle('selected', state.selectedTerminalId === id);
      syncWirePendingDevice();
    }

    function scheduleBoardPreview() {
      if (boardPreviewFrame) return;
      boardPreviewFrame = requestAnimationFrame(() => {
        boardPreviewFrame = 0;
        const elements = getBoardElements();
        for (const rail of state.project.rails) {
          for (const device of rail.devices) {
            const element = elements.devices.get(device.id);
            if (!element) continue;
            element.style.setProperty('--start', device.start);
            element.style.setProperty('--width', device.width);
            element.style.setProperty('--edge-left', `${device.start === 0 ? 4 : 2}px`);
            element.style.setProperty('--edge-right', `${device.start + device.width === rail.slots ? 6 : 2}px`);
            element.dataset.deviceWidth = device.width;
            element.classList.toggle('wide-device', device.width >= 3);
            element.classList.toggle('selected', state.editingId === device.id);
            const zone = elements.zones.get(device.id);
            zone?.style.setProperty('--occupied-start', device.start);
            zone?.style.setProperty('--occupied-width', device.width);
            const strip = elements.phaseStrips.get(device.id);
            strip?.style.setProperty('--phase-start', device.start);
            strip?.style.setProperty('--phase-width', device.width);
          }
        }
        for (const row of TERMINAL_ROWS) {
          const parent = elements.terminalRows.get(row);
          for (const terminal of state.project.terminals[row]) {
            const element = elements.terminals.get(terminal.id);
            if (!element || !parent) continue;
            if (element.parentElement !== parent) parent.append(element);
            element.style.setProperty('--start', terminal.start);
            element.style.setProperty('--width', terminal.width);
            element.style.setProperty('--edge-left', `${terminal.start === 0 ? 6 : 0}px`);
            element.style.setProperty('--edge-right', `${terminal.start + terminal.width >= MISTRAL_SLOTS_PER_ROW ? 6 : 0}px`);
          }
        }
        updateWireLayer();
        updateDeviceTextOverflow();
      });
    }

    function trackPointerGesture(event, move, finish, onCancel = null) {
      if (activePointerCancel) activePointerCancel();
      const snapshot = projectSnapshot();
      const pointerId = event.pointerId;
      const matches = pointerEvent => pointerEvent.pointerId === pointerId;
      const cleanup = () => {
        window.removeEventListener('pointermove', moving);
        window.removeEventListener('pointerup', ending);
        window.removeEventListener('pointercancel', cancelling);
        window.removeEventListener('blur', cancel);
        activePointerCancel = null;
      };
      const moving = pointerEvent => {
        if (matches(pointerEvent)) move(pointerEvent);
      };
      const ending = pointerEvent => {
        if (!matches(pointerEvent)) return;
        cleanup();
        finish(pointerEvent);
      };
      const cancel = () => {
        cleanup();
        state.project = projectFromSnapshot(snapshot);
        renderedSections.rails = null;
        resizingDeviceId = null;
        if (onCancel) onCancel();
        else {
          render();
          setStatus('Изменение отменено.');
        }
      };
      const cancelling = pointerEvent => {
        if (matches(pointerEvent)) cancel();
      };
      activePointerCancel = cancel;
      window.addEventListener('pointermove', moving);
      window.addEventListener('pointerup', ending);
      window.addEventListener('pointercancel', cancelling);
      window.addEventListener('blur', cancel);
      return cancel;
    }

    function uid() {
      return crypto.randomUUID ? crypto.randomUUID() : String(Date.now() + Math.random());
    }

    function createProject() {
      return {
        cabinet: {
          model: 'DIN panel',
          rows: MISTRAL_ROWS,
          slotsPerRow: MISTRAL_SLOTS_PER_ROW,
          totalModules: MISTRAL_TOTAL_MODULES
        },
        rails: [
          { id: uid(), name: defaultRailName(0), slots: MISTRAL_SLOTS_PER_ROW, devices: [] },
          { id: uid(), name: defaultRailName(1), slots: MISTRAL_SLOTS_PER_ROW, devices: [] },
          { id: uid(), name: defaultRailName(2), slots: MISTRAL_SLOTS_PER_ROW, devices: [] },
          { id: uid(), name: defaultRailName(3), slots: MISTRAL_SLOTS_PER_ROW, devices: [] }
        ],
        terminals: {
          top: [],
          bottom: []
        },
        consumers: [],
        wires: [],
        notes: ''
      };
    }

    function normalizeConsumer(consumer) {
      const power = Math.max(0, Number(consumer?.power) || 0);
      return {
        id: consumer?.id || uid(),
        section: String(consumer?.section || '').trim() || 'Без раздела',
        name: String(consumer?.name || '').trim(),
        power
      };
    }

    function normalizeDeviceConsumerIds(ids, allowedIds = null) {
      const values = Array.isArray(ids)
        ? ids
        : String(ids || '').split(/[,\s]+/);
      const result = [];
      for (const id of values.map(value => String(value || '').trim()).filter(Boolean)) {
        if (allowedIds && !allowedIds.has(id)) continue;
        if (!result.includes(id)) result.push(id);
      }
      return result;
    }

    function normalizeIconName(name) {
      const raw = String(name || '').trim();
      const withPrefix = raw && !raw.startsWith('mdi-') ? `mdi-${raw}` : raw;
      const normalized = MDI_NAME_MAP[name] || MDI_NAME_MAP[raw] || withPrefix;
      return mdiIconNames.has(normalized) ? normalized : 'mdi-label-outline';
    }

    function displayIconName(name) {
      return normalizeIconName(name).replace(/^mdi-/, '');
    }

    function portableIconName(name) {
      return displayIconName(name);
    }

    function defaultRailName(index) {
      return `Ряд ${index + 1}`;
    }

    function normalizeRailName(name, index) {
      return String(name || '').trim() || defaultRailName(index);
    }

    function normalizeRailDevices(devices, slots, compact = false) {
      const limit = clamp(parseInt(slots, 10) || MISTRAL_SLOTS_PER_ROW, 4, MISTRAL_SLOTS_PER_ROW);
      const sorted = (devices || [])
        .slice()
        .sort((a, b) => (parseInt(a.start, 10) || 0) - (parseInt(b.start, 10) || 0));
      const normalized = [];
      let cursor = 0;

      for (const device of sorted) {
        const width = clamp(parseInt(device.width, 10) || 1, 1, limit);
        const rawStart = clamp(parseInt(device.start, 10) || 0, 0, Math.max(0, limit - width));
        const start = compact ? cursor : Math.max(cursor, rawStart);
        if (start + width > limit) throw new Error('Оборудование не помещается в ряд.');
        normalized.push({
          ...device,
          id: device.id || uid(),
          title: String(device.title || ''),
          subtitle: String(device.subtitle || ''),
          icon: normalizeIconName(device.icon),
          color: normalizeDeviceColor(device.color),
          phases: normalizeDevicePhases(device.phases),
          consumerIds: normalizeDeviceConsumerIds(device.consumerIds),
          width,
          start
        });
        cursor = start + width;
      }

      return normalized;
    }

    function normalizeEquipmentNumbers(rails) {
      const used = new Set();
      for (const rail of rails) {
        for (const device of rail.devices) {
          if (device.number === '' || device.number === null || device.number === undefined) {
            device.number = null;
            continue;
          }
          const number = Number(device.number);
          if (Number.isSafeInteger(number) && number > 0 && !used.has(number)) {
            device.number = number;
            used.add(number);
          } else {
            device.number = null;
          }
        }
      }
    }

    function normalizeTerminalType(type) {
      const value = String(type || '').trim().toUpperCase();
      return TERMINAL_TYPES.includes(value) ? value : 'N';
    }

    function normalizeTerminalItems(items, slots = MISTRAL_SLOTS_PER_ROW) {
      const limit = clamp(parseInt(slots, 10) || MISTRAL_SLOTS_PER_ROW, 4, MISTRAL_SLOTS_PER_ROW);
      const sorted = (Array.isArray(items) ? items : [])
        .slice()
        .sort((a, b) => (parseInt(a.start, 10) || 0) - (parseInt(b.start, 10) || 0));
      const normalized = [];
      let cursor = 0;
      for (const item of sorted) {
        const width = clamp(parseInt(item.width, 10) || 1, 1, limit);
        const rawStart = clamp(parseInt(item.start, 10) || 0, 0, Math.max(0, limit - width));
        const start = Math.max(cursor, rawStart);
        if (start + width > limit) throw new Error('Оборудование не помещается в ряд.');
        normalized.push({
          id: item.id || uid(),
          type: normalizeTerminalType(item.type),
          start,
          width
        });
        cursor = start + width;
      }
      return normalized;
    }

    function normalizeTerminals(terminals) {
      const source = terminals && typeof terminals === 'object' ? terminals : {};
      return {
        top: normalizeTerminalItems(source.top, MISTRAL_SLOTS_PER_ROW),
        bottom: normalizeTerminalItems(source.bottom, MISTRAL_SLOTS_PER_ROW)
      };
    }

    function normalizeWireColor(color) {
      const value = String(color || '').trim().toUpperCase();
      if (WIRE_COLORS[value]) return value;
      const legacy = Object.entries(WIRE_COLORS).find(([, hex]) => hex.toUpperCase() === value);
      if (legacy) return legacy[0];
      return DEFAULT_WIRE_COLOR;
    }

    function wireColorValue(color) {
      const normalized = normalizeWireColor(color);
      if (state.theme === 'dark' && normalized === 'L2') return '#B7C0CA';
      return WIRE_COLORS[normalized] || WIRE_COLORS[DEFAULT_WIRE_COLOR];
    }

    function normalizeWirePoint(point) {
      return {
        dx: clamp(Number(point?.dx) || 0, -240, 240),
        dy: clamp(Number(point?.dy) || 0, -240, 240)
      };
    }

    function normalizeWireBend(point) {
      return {
        dx: clamp(Number(point?.dx) || 0, -1800, 1800),
        dy: clamp(Number(point?.dy) || 0, -1800, 1800)
      };
    }

    function snapPointToWireGrid(point) {
      return {
        x: snapValueToWireGridX(point.x),
        y: snapValueToWireGridY(point.y)
      };
    }

    function snapValueToWireGridX(value) {
      return Math.round(value / WIRE_GRID_X) * WIRE_GRID_X;
    }

    function snapValueToWireGridY(value) {
      return Math.round(value / WIRE_GRID_Y) * WIRE_GRID_Y;
    }

    function normalizeWireBends(bends, legacyShape = null) {
      const source = Array.isArray(bends) ? bends : [];
      const normalized = source.map(normalizeWireBend);
      if (!normalized.length && legacyShape) normalized.push(normalizeWireBend(legacyShape));
      return normalized.slice(0, 12);
    }

    function normalizeWires(wires, endpointIds) {
      if (!Array.isArray(wires)) return [];
      return wires
        .map(wire => ({
          id: wire?.id || uid(),
          fromDeviceId: String(wire?.fromDeviceId || ''),
          toDeviceId: String(wire?.toDeviceId || ''),
          color: normalizeWireColor(wire?.color),
          from: normalizeWirePoint(wire?.from),
          to: normalizeWirePoint(wire?.to),
          bends: normalizeWireBends(wire?.bends, wire?.shape)
        }))
        .filter(wire => (
          wire.fromDeviceId &&
          wire.toDeviceId &&
          wire.fromDeviceId !== wire.toDeviceId &&
          endpointIds.has(wire.fromDeviceId) &&
          endpointIds.has(wire.toDeviceId)
        ));
    }

    function normalizeProject(project) {
      const normalized = project && Array.isArray(project.rails) ? { ...project } : createProject();
      const sourceRails = Array.isArray(normalized.rails) && normalized.rails.length ? normalized.rails : createProject().rails;
      normalized.cabinet = {
        model: 'DIN panel',
        rows: sourceRails.length,
        slotsPerRow: MISTRAL_SLOTS_PER_ROW,
        totalModules: sourceRails.reduce((sum, rail) => sum + (clamp(parseInt(rail?.slots, 10) || MISTRAL_SLOTS_PER_ROW, 4, MISTRAL_SLOTS_PER_ROW)), 0)
      };
      normalized.rails = sourceRails.map((source, index) => {
        return {
          id: source.id || uid(),
          name: normalizeRailName(source.name, index),
          slots: clamp(parseInt(source.slots, 10) || MISTRAL_SLOTS_PER_ROW, 4, MISTRAL_SLOTS_PER_ROW),
          devices: normalizeRailDevices(source.devices, clamp(parseInt(source.slots, 10) || MISTRAL_SLOTS_PER_ROW, 4, MISTRAL_SLOTS_PER_ROW))
        };
      });
      normalizeEquipmentNumbers(normalized.rails);
      normalized.terminals = normalizeTerminals(normalized.terminals);
      normalized.consumers = Array.isArray(normalized.consumers)
        ? normalized.consumers.map(normalizeConsumer).filter(consumer => consumer.name)
        : [];
      normalized.notes = String(normalized.notes || '');
      const consumerIds = new Set(normalized.consumers.map(consumer => consumer.id));
      normalized.rails.forEach(rail => {
        rail.devices.forEach(device => {
          device.consumerIds = normalizeDeviceConsumerIds(device.consumerIds, consumerIds);
        });
      });
      const endpointIds = new Set([
        ...normalized.rails.flatMap(rail => rail.devices.map(device => device.id)),
        ...TERMINAL_ROWS.flatMap(row => normalized.terminals[row].map(terminal => terminal.id))
      ]);
      normalized.wires = normalizeWires(normalized.wires || normalized.connections, endpointIds);
      return normalized;
    }

    function mdiIcon(name, extraClass = '') {
      const mdiName = normalizeIconName(name);
      return `<span class="mdi ${escapeAttr(mdiName)}${extraClass ? ` ${escapeAttr(extraClass)}` : ''}" aria-hidden="true"></span>`;
    }

    const printIconCache = new Map();

    function preparePrintDeviceIcons() {
      document.querySelectorAll('.device > .mdi').forEach(icon => {
        if (icon.parentElement.querySelector(':scope > .print-device-icon')) return;
        const iconName = Array.from(icon.classList).find(name => name.startsWith('mdi-')) || 'mdi-label-outline';
        let source = printIconCache.get(iconName);
        if (!source) {
          const pseudo = getComputedStyle(icon, '::before');
          const rawContent = pseudo.content || '';
          const glyph = rawContent.length >= 2 ? rawContent.slice(1, -1) : '';
          if (!glyph || glyph === 'none') return;
          const canvas = document.createElement('canvas');
          canvas.width = 64;
          canvas.height = 64;
          const context = canvas.getContext('2d');
          context.clearRect(0, 0, 64, 64);
          context.fillStyle = '#3f4854';
          context.font = `42px ${pseudo.fontFamily || 'Material Design Icons'}`;
          context.textAlign = 'center';
          context.textBaseline = 'middle';
          context.fillText(glyph, 32, 32);
          source = canvas.toDataURL('image/png');
          printIconCache.set(iconName, source);
        }
        const image = document.createElement('img');
        image.className = 'print-device-icon';
        image.src = source;
        image.alt = '';
        image.setAttribute('aria-hidden', 'true');
        icon.insertAdjacentElement('afterend', image);
      });
    }

    function scheduleWireLayerUpdate() {
      updateWireLayer();
      requestAnimationFrame(() => {
        updateWireLayer();
        setTimeout(updateWireLayer, 80);
      });
    }

    function preparePrintLayout() {
      document.body.classList.toggle('print-labels', state.activePage === 'labels');
      if (state.activePage === 'labels') renderLabels();
      preparePrintDeviceIcons();
      scheduleWireLayerUpdate();
    }

    function restoreScreenLayout() {
      document.body.classList.remove('print-labels');
      scheduleWireLayerUpdate();
    }

    function formatDescriptionLine(value) {
      const line = String(value || '');
      if (!line.startsWith('!')) return escapeHtml(line);
      return `<span class="signal-line">${escapeHtml(line.slice(1).replace(/^\s+/, ''))}</span>`;
    }

    function formatMultilineText(value) {
      return String(value || '')
        .split(/\r?\n/)
        .map(formatDescriptionLine)
        .join('<br><span class="manual-break" aria-hidden="true"></span>');
    }

    function formatFirstLineText(value) {
      return formatDescriptionLine(String(value || '').split(/\r?\n/)[0] || '');
    }

    function debounce(fn, wait = 120) {
      let timer = 0;
      return (...args) => {
        window.clearTimeout(timer);
        timer = window.setTimeout(() => fn(...args), wait);
      };
    }

    function normalizeSearchText(value) {
      return String(value || '')
        .toLowerCase()
        .replace(/ё/g, 'е')
        .replace(/[^a-z0-9а-я]+/gi, ' ')
        .trim()
        .replace(/\s+/g, ' ');
    }

    function hexToRgba(hex, alpha = 1) {
      const normalized = String(hex || '').trim().replace('#', '');
      if (!/^[\da-f]{6}$/i.test(normalized)) return `rgba(79, 143, 190, ${alpha})`;
      const value = parseInt(normalized, 16);
      const r = (value >> 16) & 255;
      const g = (value >> 8) & 255;
      const b = value & 255;
      return `rgba(${r}, ${g}, ${b}, ${alpha})`;
    }

    function splitCamelCase(value) {
      return String(value || '')
        .replace(/([a-z0-9])([A-Z])/g, '$1 $2')
        .replace(/([A-Z]+)([A-Z][a-z])/g, '$1 $2')
        .trim()
        .split(/\s+/)
        .filter(Boolean);
    }

    function transliterateTokenToRu(token) {
      const source = String(token || '').toLowerCase();
      const digraphs = [
        ['sch', 'щ'],
        ['sh', 'ш'],
        ['ch', 'ч'],
        ['ya', 'я'],
        ['yu', 'ю'],
        ['yo', 'е'],
        ['zh', 'ж'],
        ['kh', 'х'],
        ['ts', 'ц'],
        ['ph', 'ф'],
        ['th', 'т'],
        ['ck', 'к'],
        ['qu', 'кв']
      ];
      const letters = {
        a: 'а', b: 'б', c: 'к', d: 'д', e: 'е', f: 'ф', g: 'г', h: 'х', i: 'и', j: 'дж',
        k: 'к', l: 'л', m: 'м', n: 'н', o: 'о', p: 'п', q: 'к', r: 'р', s: 'с', t: 'т',
        u: 'у', v: 'в', w: 'в', x: 'кс', y: 'й', z: 'з', '0': '0', '1': '1', '2': '2',
        '3': '3', '4': '4', '5': '5', '6': '6', '7': '7', '8': '8', '9': '9'
      };
      let rest = source;
      let result = '';
      while (rest) {
        const found = digraphs.find(([part]) => rest.startsWith(part));
        if (found) {
          result += found[1];
          rest = rest.slice(found[0].length);
          continue;
        }
        result += letters[rest[0]] || rest[0];
        rest = rest.slice(1);
      }
      return result;
    }

    function getRussianVariantsForToken(token) {
      const normalizedToken = String(token || '').toLowerCase();
      const mapped = MDI_RU_TOKEN_MAP[normalizedToken];
      if (mapped && mapped.length) return mapped;
      const transliterated = transliterateTokenToRu(normalizedToken);
      return transliterated ? [transliterated, `иконка ${transliterated}`] : [normalizedToken];
    }

    function buildMdiIconSearchIndex() {
      if (mdiSearchReady) return;
      for (const name of mdiIcons) {
        const tokens = String(name || '')
          .replace(/^mdi-/, '')
          .split('-')
          .filter(Boolean);
        const aliases = MDI_VALUE_ALIASES[name] || [];
        const terms = new Set([name, name.replace(/^mdi-/, ''), tokens.join(' ')]);
        const ruPrimaryTokens = [];
        const ruSecondaryTokens = [];

        for (const token of tokens) {
          terms.add(token);
          const ruSynonyms = getRussianVariantsForToken(token);
          ruPrimaryTokens.push(ruSynonyms[0]);
          ruSecondaryTokens.push(ruSynonyms[1] || ruSynonyms[0]);
          for (const synonym of ruSynonyms) terms.add(synonym);
        }

        if (ruPrimaryTokens.length) {
          terms.add(ruPrimaryTokens.join(' '));
          terms.add(`иконка ${ruPrimaryTokens.join(' ')}`);
        }
        if (ruSecondaryTokens.length) {
          terms.add(ruSecondaryTokens.join(' '));
          terms.add(`значок ${ruSecondaryTokens.join(' ')}`);
        }

        for (const alias of aliases) {
          terms.add(alias);
          for (const token of splitCamelCase(alias)) {
            const normalizedToken = token.toLowerCase();
            terms.add(normalizedToken);
            const ruSynonyms = getRussianVariantsForToken(normalizedToken);
            for (const synonym of ruSynonyms) terms.add(synonym);
          }
        }

        const iconSynonyms = MDI_RU_ICON_MAP[name];
        if (iconSynonyms) {
          for (const synonym of iconSynonyms) terms.add(synonym);
        }

        const normalizedTerms = Array.from(terms)
          .map(term => normalizeSearchText(term))
          .filter(Boolean);
        mdiIconSearchIndex.set(name, Array.from(new Set(normalizedTerms)));
      }
      mdiSearchReady = true;
    }

    function filterMdiIcons(query) {
      const normalizedQuery = normalizeSearchText(query);
      if (iconFilterCache.has(normalizedQuery)) return iconFilterCache.get(normalizedQuery);
      if (normalizedQuery) buildMdiIconSearchIndex();
      const queryTokens = normalizedQuery ? normalizedQuery.split(' ').filter(Boolean) : [];
      const result = !normalizedQuery
        ? mdiIcons
        : mdiIcons.filter(name => {
          const searchTerms = mdiIconSearchIndex.get(name) || [normalizeSearchText(name)];
          return queryTokens.every(token => searchTerms.some(term => term.includes(token)));
        });
      if (iconFilterCache.size >= ICON_FILTER_CACHE_LIMIT) iconFilterCache.delete(iconFilterCache.keys().next().value);
      iconFilterCache.set(normalizedQuery, result);
      return result;
    }

    function disconnectIconObserver() {
      if (!iconGridObserver) return;
      iconGridObserver.disconnect();
      iconGridObserver = null;
    }

    function appendIconBatch() {
      if (!iconRenderState) return;
      const { names, selected } = iconRenderState;
      const start = iconRenderState.renderedCount;
      const end = Math.min(start + ICON_RENDER_BATCH, names.length);
      if (start >= end) {
        disconnectIconObserver();
        iconRenderState.sentinel?.remove();
        iconRenderState.sentinel = null;
        return;
      }

      const batchMarkup = names.slice(start, end).map(name => `
        <button class="icon-option ${name === selected ? 'selected' : ''}" type="button" data-icon="${name}" title="${displayIconName(name)}" aria-label="${displayIconName(name)}">
          ${mdiIcon(name)}
        </button>
      `).join('');
      els.iconGridItems.insertAdjacentHTML('beforeend', batchMarkup);
      iconRenderState.renderedCount = end;

      if (iconRenderState.sentinel) {
        els.iconGridItems.appendChild(iconRenderState.sentinel);
      }
      syncIconGridChrome();

      if (iconRenderState.renderedCount >= names.length) {
        disconnectIconObserver();
        iconRenderState.sentinel?.remove();
        iconRenderState.sentinel = null;
      }
    }

    function clamp(value, min, max) {
      return Math.min(max, Math.max(min, value));
    }

    function normalizeDeviceColor(color) {
      return DEVICE_COLORS.includes(color) ? color : DEVICE_COLORS[0];
    }

    function normalizeDevicePhases(phases) {
      const values = Array.isArray(phases)
        ? phases
        : String(phases || '').split(/[,\s]+/);
      return ['L1', 'L2', 'L3'].filter(phase => values.map(String).map(value => value.toUpperCase()).includes(phase));
    }

    function readDevicePhases() {
      return els.devicePhaseInputs
        .filter(input => input.checked)
        .map(input => input.value);
    }

    function syncDevicePhaseInputs(phases = []) {
      const normalized = normalizeDevicePhases(phases);
      els.devicePhaseInputs.forEach(input => {
        input.checked = normalized.includes(input.value);
      });
    }

    function renderDeviceConsumerPicker(selectedIds = []) {
      const selected = new Set(normalizeDeviceConsumerIds(selectedIds));
      if (!state.project.consumers.length) {
        els.deviceConsumerList.innerHTML = '<div class="device-consumer-empty">Потребители ещё не добавлены</div>';
        return;
      }
      const groups = [];
      const bySection = new Map();
      for (const consumer of state.project.consumers) {
        if (!bySection.has(consumer.section)) {
          const group = { name: consumer.section, consumers: [] };
          bySection.set(consumer.section, group);
          groups.push(group);
        }
        bySection.get(consumer.section).consumers.push(consumer);
      }
      els.deviceConsumerList.innerHTML = groups.map(group => `
        <div class="device-consumer-group">
          <div class="device-consumer-group-title" title="${escapeAttr(group.name)}">${escapeHtml(group.name)}</div>
          ${group.consumers.map(consumer => {
            const linked = findDeviceByConsumer(consumer.id);
            const linkedElsewhere = linked && linked.device.id !== state.editingId;
            const power = consumer.power ? formatPower(consumer.power) : '';
            const suffix = linkedElsewhere ? `, сейчас: ${linked.device.title || 'Без имени'}` : '';
            const meta = [power, linkedElsewhere ? linked.device.title || 'Без имени' : ''].filter(Boolean).join(' · ');
            return `
              <label class="device-consumer-option" title="${escapeAttr(consumer.name + suffix)}">
                <input type="checkbox" value="${escapeAttr(consumer.id)}" data-device-consumer ${selected.has(consumer.id) ? 'checked' : ''}>
                <span>${escapeHtml(consumer.name)}</span>
                ${meta ? `<small>${escapeHtml(meta)}</small>` : ''}
              </label>
            `;
          }).join('')}
        </div>
      `).join('');
    }

    function readDeviceConsumerIds() {
      return Array.from(els.deviceConsumerList.querySelectorAll('[data-device-consumer]'))
        .filter(input => input.checked)
        .map(input => input.value);
    }

    function unlinkConsumersFromOtherDevices(consumerIds, targetDeviceId) {
      projectIndexes = null;
      const ids = new Set(normalizeDeviceConsumerIds(consumerIds));
      if (!ids.size) return;
      for (const rail of state.project.rails) {
        for (const device of rail.devices) {
          if (device.id === targetDeviceId) continue;
          device.consumerIds = normalizeDeviceConsumerIds(device.consumerIds).filter(id => !ids.has(id));
        }
      }
    }

    function linkConsumerToDevice(consumerId, deviceId) {
      const consumer = findConsumer(consumerId);
      const found = findDevice(deviceId);
      if (!consumer || !found) return false;
      unlinkConsumersFromOtherDevices([consumer.id], found.device.id);
      const ids = normalizeDeviceConsumerIds(found.device.consumerIds);
      if (!ids.includes(consumer.id)) ids.push(consumer.id);
      found.device.consumerIds = ids;
      return true;
    }

    function isConfigLocked(showMessage = true) {
      if (!state.configLocked) return false;
      if (showMessage) setStatus('Изменения заблокированы.');
      return true;
    }

    function syncLockToggle() {
      document.body.classList.toggle('config-locked', state.configLocked);
      els.lockToggle.classList.toggle('active', state.configLocked);
      els.lockToggle.setAttribute('aria-pressed', String(state.configLocked));
      els.lockToggle.title = state.configLocked ? 'Отключить блокировку изменений' : 'Включить блокировку изменений';
      els.lockToggle.setAttribute('aria-label', state.configLocked ? 'Изменения заблокированы' : 'Изменения разблокированы');
      els.importConfig.disabled = state.configLocked;
      els.importConfig.setAttribute('aria-disabled', String(state.configLocked));
      els.importConfig.title = state.configLocked ? 'Импорт недоступен: изменения заблокированы' : 'Импортировать конфигурацию JSON';
      els.importConfig.setAttribute('aria-label', els.importConfig.title);
      els.newProject.disabled = state.configLocked;
      els.newProject.setAttribute('aria-disabled', String(state.configLocked));
      els.newProject.title = state.configLocked ? 'Очистка недоступна: изменения заблокированы' : 'Базовая конфигурация чистого щита';
      els.newProject.setAttribute('aria-label', state.configLocked ? 'Очистка недоступна: изменения заблокированы' : 'Очистить конфигурацию');
      if (state.configLocked) {
        state.wireMode = false;
        state.pendingWireDeviceId = null;
      }
      syncWireControls();
      els.rails.querySelectorAll('[data-add-consumer], [data-add-rail]').forEach(button => {
        button.disabled = state.configLocked;
        button.setAttribute('aria-disabled', String(state.configLocked));
      });
      els.rails.querySelectorAll('[data-consumer]').forEach(card => {
        card.setAttribute('draggable', String(!state.configLocked));
      });
      els.rails.querySelectorAll('[data-consumer-group-drag]').forEach(header => {
        header.setAttribute('draggable', String(!state.configLocked));
      });
      syncHistoryButtons();
    }

    function syncPhaseFilterButtons(animate = false) {
      const filter = els.topbar.querySelector('.phase-filter');
      filter?.classList.toggle('animating', animate);
      filter?.querySelectorAll('[data-phase-filter]').forEach(button => {
        const active = button.dataset.phaseFilter === state.phaseFilter;
        button.classList.toggle('active', active);
        button.setAttribute('aria-pressed', String(active));
      });
      if (animate) {
        window.setTimeout(() => filter?.classList.remove('animating'), 240);
      }
    }

    function persistLockState() {
      storage.write(LOCK_STORAGE_KEY, JSON.stringify(state.configLocked));
    }

    function syncThemeToggle() {
      const isDark = state.theme === 'dark';
      document.body.classList.toggle('theme-dark', isDark);
      els.themeToggle.classList.toggle('active', isDark);
      els.themeToggle.setAttribute('aria-pressed', String(isDark));
      els.themeToggle.title = isDark ? 'Включить светлую тему' : 'Включить тёмную тему';
      els.themeToggle.setAttribute('aria-label', els.themeToggle.title);
    }

    function toggleTheme() {
      state.theme = state.theme === 'dark' ? 'light' : 'dark';
      storage.write(THEME_STORAGE_KEY, state.theme);
      syncThemeToggle();
      updateWireLayer();
    }

    const modalStack = [];

    function modalFocusTargets(modal) {
      const roots = [modal];
      if (modal === els.deviceModal && els.deviceColorPopover.classList.contains('open')) roots.push(els.deviceColorPopover);
      return roots.flatMap(root => Array.from(root.querySelectorAll('button, a[href], input, select, textarea, [tabindex]')))
        .filter(element => !element.disabled && element.tabIndex >= 0 && !element.closest('[inert]') && getComputedStyle(element).visibility === 'visible' && element.getClientRects().length);
    }

    function syncModalChrome() {
      const active = modalStack.at(-1)?.modal;
      document.body.classList.toggle('modal-active', Boolean(active));
      for (const element of document.body.children) {
        const allowed = element === active || (active === els.deviceModal && element === els.deviceColorPopover);
        element.inert = element.classList.contains('modal-backdrop') ? element !== active : Boolean(active) && !allowed;
      }
    }

    function openModal(modal) {
      if (modalStack.some(entry => entry.modal === modal)) return;
      const returnFocus = document.activeElement;
      const focusAttribute = ['id', 'data-label-device', 'data-edit-rail'].find(name => returnFocus?.hasAttribute(name));
      const focusSelector = focusAttribute ? `[${focusAttribute}="${CSS.escape(returnFocus.getAttribute(focusAttribute))}"]` : null;
      modalStack.push({ modal, returnFocus, focusSelector });
      modal.classList.add('open');
      modal.tabIndex = -1;
      syncModalChrome();
      (modalFocusTargets(modal)[0] || modal).focus();
    }

    function closeModal(modal) {
      const index = modalStack.findIndex(entry => entry.modal === modal);
      const entry = index < 0 ? null : modalStack.splice(index, 1)[0];
      modal.classList.remove('open');
      syncModalChrome();
      const active = modalStack.at(-1)?.modal;
      const previous = entry?.returnFocus;
      if (previous?.isConnected && !previous.closest('[inert]') && previous.getClientRects().length) previous.focus();
      else if (active) (modalFocusTargets(active)[0] || active).focus();
      queueMicrotask(() => {
        if (document.activeElement !== document.body || !entry?.focusSelector) return;
        const replacement = document.querySelector(entry.focusSelector);
        if (replacement && !replacement.closest('[inert]') && getComputedStyle(replacement).visibility === 'visible') replacement.focus();
      });
    }

    document.addEventListener('keydown', event => {
      if (event.key !== 'Tab') return;
      const modal = modalStack.at(-1)?.modal;
      if (!modal) return;
      const targets = modalFocusTargets(modal);
      const index = targets.indexOf(document.activeElement);
      if (!targets.length) {
        event.preventDefault();
        modal.focus();
      } else if (event.shiftKey && index <= 0) {
        event.preventDefault();
        targets.at(-1).focus();
      } else if (!event.shiftKey && (index < 0 || index === targets.length - 1)) {
        event.preventDefault();
        targets[0].focus();
      }
    });

    function syncIconGridChrome() {
      if (!els.iconGridScroll) return;
      const scrollTop = els.iconGridScroll.scrollTop;
      const canScroll = els.iconGridScroll.scrollHeight - els.iconGridScroll.clientHeight > 2;
      const isScrolled = scrollTop > 2;
      const hasBelow = scrollTop + els.iconGridScroll.clientHeight < els.iconGridScroll.scrollHeight - 2;
      els.iconGridScroll.style.setProperty('--icon-fade-top-opacity', canScroll && isScrolled ? '1' : '0');
      els.iconGridScroll.style.setProperty('--icon-fade-bottom-opacity', canScroll && hasBelow ? '1' : '0');
    }

    function closeColorPopover() {
      els.deviceColorPopover?.classList.remove('open');
      els.iconSearchPreview?.setAttribute('aria-expanded', 'false');
      if (els.deviceColorPopover) {
        els.deviceColorPopover.style.left = '';
        els.deviceColorPopover.style.top = '';
      }
    }

    function positionColorPopover() {
      if (!els.deviceColorPopover || !els.iconSearchPreview || !els.deviceColorPopover.classList.contains('open')) return;
      const triggerRect = els.iconSearchPreview.getBoundingClientRect();
      const popoverRect = els.deviceColorPopover.getBoundingClientRect();
      const left = clamp(triggerRect.right - popoverRect.width, 12, window.innerWidth - popoverRect.width - 12);
      const top = clamp(triggerRect.bottom + 8, 12, window.innerHeight - popoverRect.height - 12);
      els.deviceColorPopover.style.left = `${left}px`;
      els.deviceColorPopover.style.top = `${top}px`;
    }

    function toggleColorPopover(force) {
      if (!els.deviceColorPopover || !els.iconSearchPreview) return;
      const shouldOpen = typeof force === 'boolean' ? force : !els.deviceColorPopover.classList.contains('open');
      els.deviceColorPopover.classList.toggle('open', shouldOpen);
      els.iconSearchPreview.setAttribute('aria-expanded', String(shouldOpen));
      if (shouldOpen) requestAnimationFrame(positionColorPopover);
    }

    function syncSelectedIconPreview() {
      if (!els.iconSearchPreview) return;
      const selectedIconName = normalizeIconName(state.selectedIcon);
      const color = normalizeDeviceColor(els.deviceColor.value);
      els.iconSearchPreview.innerHTML = mdiIcon(selectedIconName);
      els.iconSearchPreview.style.setProperty('--preview-color', color);
      els.iconSearchPreview.style.setProperty('--preview-bg', hexToRgba(color, 0.18));
      if (els.iconSearch) {
        els.iconSearch.placeholder = displayIconName(selectedIconName);
      }
    }

    function syncDeviceColorPreview() {
      els.deviceColor.value = normalizeDeviceColor(els.deviceColor.value);
      syncSelectedIconPreview();
      if (els.deviceColorPreview) {
        els.deviceColorPreview.style.setProperty('--preview-color', els.deviceColor.value);
      }
      els.deviceColorPalette.querySelectorAll('[data-color-option]').forEach(button => {
        button.classList.toggle('selected', button.dataset.colorOption === els.deviceColor.value);
      });
    }

    function persistCollapsedConsumerSections() {
      storage.write(COLLAPSED_CONSUMER_SECTIONS_KEY, JSON.stringify(Array.from(state.collapsedConsumerSections)));
    }

    function restoreCollapsedConsumerSections() {
      try {
        const saved = JSON.parse(storage.read(COLLAPSED_CONSUMER_SECTIONS_KEY) || '[]');
        state.collapsedConsumerSections = new Set(Array.isArray(saved) ? saved.map(String) : []);
      } catch {
        state.collapsedConsumerSections = new Set();
      }
    }

    function renderColorPalette() {
      els.deviceColorPalette.innerHTML = DEVICE_COLORS.map(color => `
        <button
          class="color-option ${color === normalizeDeviceColor(els.deviceColor.value) ? 'selected' : ''}"
          type="button"
          data-color-option="${color}"
          style="--swatch-color:${color}"
          aria-label="${color}">
        </button>
      `).join('');
    }

    function setDeviceColor(color) {
      els.deviceColor.value = normalizeDeviceColor(color);
      syncDeviceColorPreview();
      closeColorPopover();
    }

    let projectIndexes = null;
    let preparedProject = null;
    let pendingRenderProject = null;
    let renderedLabelsRails = null;
    let renderedLabelsSettings = null;
    const renderedSections = {};
    let renderedSelectorsKey = null;
    let renderFrame = 0;
    let wireRenderPending = false;
    let textMeasurePending = false;

    // Замена модели обновляет индексы автоматически; изменение связей сбрасывает их явно.
    function getProjectIndexes() {
      if (projectIndexes?.project === state.project) return projectIndexes;
      const indexes = {
        project: state.project,
        devices: new Map(),
        consumers: new Map(),
        terminals: new Map(),
        wires: new Map(),
        deviceByConsumer: new Map()
      };
      for (const rail of state.project.rails) {
        for (const device of rail.devices) {
          const entry = { rail, device };
          indexes.devices.set(device.id, entry);
          for (const id of normalizeDeviceConsumerIds(device.consumerIds)) {
            if (!indexes.deviceByConsumer.has(id)) indexes.deviceByConsumer.set(id, entry);
          }
        }
      }
      for (const consumer of state.project.consumers) indexes.consumers.set(consumer.id, consumer);
      for (const row of TERMINAL_ROWS) {
        for (const terminal of state.project.terminals?.[row] || []) indexes.terminals.set(terminal.id, { row, terminal });
      }
      for (const wire of state.project.wires || []) indexes.wires.set(wire.id, wire);
      projectIndexes = indexes;
      return indexes;
    }

    // Сериализуем разделы один раз: их строки используются для истории, записи и сравнения.
    function prepareCurrentProject() {
      state.project = normalizeProject(state.project);
      const parts = {};
      const entries = [];
      for (const [name, value] of Object.entries(state.project)) {
        const serialized = JSON.stringify(value);
        if (serialized === undefined) continue;
        parts[name] = serialized;
        entries.push(`${JSON.stringify(name)}:${serialized}`);
      }
      preparedProject = { project: state.project, parts, snapshot: `{${entries.join(',')}}` };
      return preparedProject;
    }

    function findDevice(id) {
      return getProjectIndexes().devices.get(id) || null;
    }

    function findConnectable(id) {
      const device = findDevice(id);
      if (device) return { kind: 'device', ...device };
      const terminal = findTerminal(id);
      if (terminal) return { kind: 'terminal', ...terminal };
      return null;
    }

    function projectSnapshot(project = state.project) {
      return JSON.stringify(normalizeProject(project));
    }

    function projectFromSnapshot(snapshot) {
      return normalizeProject(JSON.parse(snapshot));
    }

    function syncHistoryButtons() {
      const locked = state.configLocked;
      const canUndo = !locked && state.historyIndex > 0;
      const canRedo = !locked && state.historyIndex >= 0 && state.historyIndex < state.history.length - 1;
      els.undoProject.disabled = !canUndo;
      els.redoProject.disabled = !canRedo;
      els.undoProject.setAttribute('aria-disabled', String(!canUndo));
      els.redoProject.setAttribute('aria-disabled', String(!canRedo));
    }

    const HISTORY_LIMIT = 100;
    const HISTORY_MEMORY_LIMIT = 16 * 1024 * 1024;

    function recordHistory() {
      const prepared = prepareCurrentProject();
      const snapshot = prepared.snapshot;
      pendingRenderProject = prepared.project;
      // Повторно используем подготовку только внутри текущего синхронного изменения.
      queueMicrotask(() => {
        if (pendingRenderProject === prepared.project) pendingRenderProject = null;
      });
      scheduleAutosave();
      if (state.history[state.historyIndex] === snapshot) {
        syncHistoryButtons();
        return;
      }
      state.history = state.history.slice(0, state.historyIndex + 1);
      state.history.push(snapshot);
      let bytes = state.history.reduce((sum, entry) => sum + entry.length * 2, 0);
      while (state.history.length > 1 && (state.history.length > HISTORY_LIMIT || bytes > HISTORY_MEMORY_LIMIT)) {
        bytes -= state.history.shift().length * 2;
      }
      state.historyIndex = state.history.length - 1;
      syncHistoryButtons();
    }

    function clearTransientState() {
      state.editingId = null;
      state.editingRailId = null;
      state.editingConsumerId = null;
      state.pendingPlacement = null;
      state.contextId = null;
      state.consumerContextId = null;
      state.terminalContextId = null;
      state.pendingWireDeviceId = null;
      state.selectedWireId = null;
      state.hoveredWireId = null;
      state.selectedTerminalId = null;
      state.wireSelectionCycle = { ids: [], index: -1, x: 0, y: 0, time: 0 };
      hideContextMenu();
      hideDeviceTooltip();
    }

    function toggleWireMode(force = null) {
      if (isConfigLocked()) return;
      if (!state.wiresVisible) return;
      state.wireMode = typeof force === 'boolean' ? force : !state.wireMode;
      state.pendingWireDeviceId = null;
      syncWireControls();
      syncWirePendingDevice();
      setStatus(state.wireMode ? 'Выберите две точки подключения для провода.' : 'Режим проводов выключен.');
    }

    function toggleWiresVisibility() {
      if (isConfigLocked()) return;
      state.wiresVisible = !state.wiresVisible;
      if (!state.wiresVisible) {
        state.wireMode = false;
        state.pendingWireDeviceId = null;
        state.selectedWireId = null;
        state.hoveredWireId = null;
      }
      syncWireControls();
      syncWirePendingDevice();
      updateWireLayer();
      setStatus(state.wiresVisible ? 'Провода показаны.' : 'Провода скрыты.');
    }

    function selectWire(id) {
      if (!state.wiresVisible) return;
      state.selectedWireId = id;
      state.selectedTerminalId = null;
      state.pendingWireDeviceId = null;
      const wire = findWire(id);
      if (wire) state.wireColor = normalizeWireColor(wire.color);
      syncWireControls();
      updateWireLayer();
      syncWirePendingDevice();
    }

    function setHoveredWire(id) {
      if (!state.wiresVisible) id = null;
      const nextId = id && findWire(id) ? id : null;
      if (state.hoveredWireId === nextId) return;
      const previousId = state.hoveredWireId;
      state.hoveredWireId = nextId;
      syncWireHoverClasses(previousId, false);
      syncWireHoverClasses(nextId, true);
    }

    function syncWireHoverClasses(id, hovered) {
      if (!id) return;
      els.rails.querySelectorAll(`[data-wire-move="${CSS.escape(id)}"]`).forEach(element => {
        if (element.classList.contains('selected')) return;
        element.classList.toggle('hovered', hovered);
      });
    }

    function setCurrentWireColor(color) {
      const normalized = normalizeWireColor(color);
      state.wireColor = normalized;
      syncWireControls();
      const wire = findWire(state.selectedWireId);
      if (!wire || isConfigLocked() || !state.wiresVisible) return;
      wire.color = normalized;
      setStatus('Цвет провода изменён.');
      recordHistory();
      updateWireLayer();
    }

    function createWireBetween(fromDeviceId, toDeviceId) {
      if (!fromDeviceId || !toDeviceId || fromDeviceId === toDeviceId) return false;
      if (!findConnectable(fromDeviceId) || !findConnectable(toDeviceId)) return false;
      const color = normalizeWireColor(state.wireColor);
      const wire = {
        id: uid(),
        fromDeviceId,
        toDeviceId,
        color,
        from: { dx: 0, dy: 0 },
        to: { dx: 0, dy: 0 },
        bends: []
      };
      state.project.wires.push(wire);
      state.selectedWireId = wire.id;
      state.pendingWireDeviceId = null;
      setStatus('Провод добавлен. Концы и линию можно перетаскивать.');
      recordHistory();
      render();
      return true;
    }

    function handleWireDeviceClick(deviceId) {
      if (!state.wireMode || isConfigLocked()) return false;
      if (!findConnectable(deviceId)) return false;
      if (!state.pendingWireDeviceId) {
        state.pendingWireDeviceId = deviceId;
        state.selectedWireId = null;
        syncWirePendingDevice();
        setStatus('Выберите вторую точку подключения для провода.');
        return true;
      }
      if (state.pendingWireDeviceId === deviceId) {
        state.pendingWireDeviceId = null;
        syncWirePendingDevice();
        setStatus('Выберите первую точку подключения для провода.');
        return true;
      }
      createWireBetween(state.pendingWireDeviceId, deviceId);
      return true;
    }

    function deleteSelectedWire() {
      if (isConfigLocked(false) || !state.selectedWireId) return false;
      const before = state.project.wires.length;
      state.project.wires = state.project.wires.filter(wire => wire.id !== state.selectedWireId);
      if (state.project.wires.length === before) return false;
      state.selectedWireId = null;
      state.hoveredWireId = null;
      setStatus('Провод удалён.');
      recordHistory();
      render();
      return true;
    }

    function addWireBendAtPoint(wireId, board, point) {
      if (isConfigLocked()) return false;
      const now = Date.now();
      if (now - state.lastWireBendAddedAt < 180) return true;
      const wire = findWire(wireId);
      if (!wire || !board) return false;
      const boardRect = board.getBoundingClientRect();
      const from = wireEndpointPosition(wire, 'from', boardRect);
      const to = wireEndpointPosition(wire, 'to', boardRect);
      if (!from || !to) return false;
      const clickPoint = { x: point.x - boardRect.left, y: point.y - boardRect.top };
      const routePoints = [from, ...wireBendPositions(wire, from, to), to];
      const nearestSegment = routePoints.slice(0, -1)
        .map((start, index) => {
          const end = routePoints[index + 1];
          const length = Math.hypot(end.x - start.x, end.y - start.y);
          const denominator = length * length || 1;
          const t = clamp(((clickPoint.x - start.x) * (end.x - start.x) + (clickPoint.y - start.y) * (end.y - start.y)) / denominator, 0, 1);
          const projection = {
            x: start.x + (end.x - start.x) * t,
            y: start.y + (end.y - start.y) * t
          };
          return {
            index,
            length,
            distance: Math.hypot(clickPoint.x - projection.x, clickPoint.y - projection.y)
          };
        })
        .sort((a, b) => a.distance - b.distance)[0];
      if (!nearestSegment || nearestSegment.length < MIN_WIRE_BEND_SEGMENT_LENGTH) {
        setStatus('Участок слишком короткий для излома.');
        return false;
      }
      const midpoint = wireMidpoint(from, to);
      const snappedPoint = snapPointToWireGrid(clickPoint);
      wire.bends = normalizeWireBends(wire.bends);
      wire.bends.splice(nearestSegment.index, 0, normalizeWireBend({
        dx: snappedPoint.x - midpoint.x,
        dy: snappedPoint.y - midpoint.y
      }));
      state.selectedWireId = wire.id;
      state.hoveredWireId = wire.id;
      state.lastWireBendAddedAt = now;
      setStatus('Излом провода добавлен.');
      recordHistory();
      render();
      return true;
    }

    function addWireBendAtEvent(wireId, event) {
      return addWireBendAtPoint(wireId, event.target.closest('.board'), {
        x: event.clientX,
        y: event.clientY
      });
    }

    function deleteWireBend(wireId, bendIndex) {
      if (isConfigLocked()) return false;
      const wire = findWire(wireId);
      const index = parseInt(bendIndex, 10);
      if (!wire || Number.isNaN(index)) return false;
      wire.bends = normalizeWireBends(wire.bends);
      if (index < 0 || index >= wire.bends.length) return false;
      wire.bends.splice(index, 1);
      state.selectedWireId = wire.id;
      state.hoveredWireId = wire.id;
      state.lastWireBendPointer = null;
      state.suppressWireClickUntil = Date.now() + 260;
      setStatus('Излом провода удалён.');
      recordHistory();
      render();
      return true;
    }

    function restoreHistory(offset) {
      if (isConfigLocked()) return;
      const nextIndex = state.historyIndex + offset;
      if (nextIndex < 0 || nextIndex >= state.history.length) return;
      state.historyIndex = nextIndex;
      state.project = projectFromSnapshot(state.history[state.historyIndex]);
      clearTransientState();
      setStatus(offset < 0 ? 'Изменение отменено.' : 'Изменение возвращено.');
      render();
    }

    function render() {
      cancelAnimationFrame(boardPreviewFrame);
      boardPreviewFrame = 0;
      const prepared = pendingRenderProject === state.project && preparedProject?.project === state.project
        ? preparedProject
        : prepareCurrentProject();
      pendingRenderProject = null;
      const { parts } = prepared;
      const boardChanged = parts.rails !== renderedSections.rails || parts.terminals !== renderedSections.terminals;
      const consumersChanged = boardChanged || parts.consumers !== renderedSections.consumers;
      const wireUiKey = JSON.stringify([state.selectedWireId, state.hoveredWireId, state.wiresVisible, state.wireMode]);
      const wiresChanged = boardChanged || parts.wires !== renderedSections.wires || wireUiKey !== renderedSections.wireUiKey;
      if (boardChanged || consumersChanged) renderRails({ board: boardChanged, consumers: consumersChanged });
      else syncBoardSelection();
      const selectorsKey = JSON.stringify(state.project.rails.map(({ id, name }) => [id, name]));
      if (selectorsKey !== renderedSelectorsKey) {
        renderSelectors();
        renderedSelectorsKey = selectorsKey;
      }
      if (boardChanged) els.printLabels.disabled = !state.project.rails.some(rail => rail.devices.length);
      renderLabels();
      Object.assign(renderedSections, parts, { wireUiKey });
      scheduleAutosave();
      syncLockToggle();
      wireRenderPending ||= wiresChanged;
      textMeasurePending ||= boardChanged;
      if (!renderFrame && (wireRenderPending || textMeasurePending)) {
        renderFrame = requestAnimationFrame(() => {
          renderFrame = 0;
          const updateWires = wireRenderPending;
          const measureText = textMeasurePending;
          wireRenderPending = false;
          textMeasurePending = false;
          if (updateWires) updateWireLayer();
          if (measureText) updateDeviceTextOverflow();
        });
      }
    }

    function setAppPage(page) {
      state.activePage = page === 'labels' ? 'labels' : 'board';
      const labelsActive = state.activePage === 'labels';
      [els.boardWorkspace, els.labelsWorkspace].forEach(workspace => {
        workspace.classList.remove('page-switching');
        workspace.style.removeProperty('--page-switch-offset');
      });
      els.boardWorkspace.hidden = labelsActive;
      els.labelsWorkspace.hidden = !labelsActive;
      document.body.classList.toggle('labels-page', labelsActive);
      const activeWorkspace = labelsActive ? els.labelsWorkspace : els.boardWorkspace;
      activeWorkspace.style.setProperty('--page-switch-offset', labelsActive ? '12px' : '-12px');
      void activeWorkspace.offsetWidth;
      activeWorkspace.classList.add('page-switching');
      activeWorkspace.addEventListener('animationend', () => {
        activeWorkspace.classList.remove('page-switching');
        activeWorkspace.style.removeProperty('--page-switch-offset');
      }, { once: true });
      els.pageTabs.forEach(button => {
        const active = button.dataset.pageTab === state.activePage;
        button.classList.toggle('active', active);
        button.setAttribute('aria-selected', String(active));
      });
      if (labelsActive) {
        hideContextMenu();
        hideDeviceTooltip();
        renderLabels();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        requestAnimationFrame(() => {
          updateWireLayer();
          updateDeviceTextOverflow();
        });
      }
    }

    function equipmentLabelHtml(device, rail, kind) {
      const icon = normalizeIconName(device.icon || DEFAULT_DEVICE_ICON);
      const modules = clamp(parseInt(device.width, 10) || 1, 1, MISTRAL_SLOTS_PER_ROW);
      if (modules > 12) {
        return equipmentLabelHtml({ ...device, width: 12 }, rail, kind)
          + equipmentLabelHtml({ ...device, width: modules - 12 }, rail, kind);
      }
      const number = device.number !== null && device.number !== undefined && device.number !== ''
        ? `<span class="equipment-label-number">${escapeHtml(device.number)}</span>`
        : '';
      const topline = `<span class="equipment-label-topline"><span class="equipment-label-icon equipment-label-icon-top" aria-hidden="true"><span class="mdi ${escapeAttr(icon)}"></span></span>${number}</span>`;
      const backgroundIcon = `<span class="equipment-label-icon equipment-label-icon-background" aria-hidden="true"><span class="mdi ${escapeAttr(icon)}"></span></span>`;
      const labelTitle = `${rail.name || 'Ряд'} · ${device.title || 'Без имени'}`;
      const labelInteraction = isConfigLocked()
        ? 'tabindex="-1" aria-disabled="true"'
        : 'tabindex="0"';
      return `
        <div class="label-cut-cell">
          <span class="label-cut-mark top-left" aria-hidden="true"></span>
          <span class="label-cut-mark top-right" aria-hidden="true"></span>
          <span class="label-cut-mark bottom-left" aria-hidden="true"></span>
          <span class="label-cut-mark bottom-right" aria-hidden="true"></span>
          <div class="equipment-label ${kind} modules-${modules}" data-label-device="${escapeAttr(device.id)}" role="button" ${labelInteraction} style="--label-color:${escapeAttr(normalizeDeviceColor(device.color))};--modules:${modules}" title="${escapeAttr(labelTitle)}" aria-label="Редактировать: ${escapeAttr(device.title || 'Без имени')}">
            ${backgroundIcon}
            ${topline}
            <span class="equipment-label-text">
              <span class="equipment-label-title">${escapeHtml(addLabelWordBreaks(device.title || 'Без имени'))}</span>
            </span>
          </div>
        </div>`;
    }

    function addLabelWordBreaks(value) {
      const vowels = /[аеёиоуыэюя]/i;
      return String(value).replace(/[а-яё]{7,}/gi, word => {
        const letters = Array.from(word);
        let lastBreak = 0;
        return letters.map((letter, index) => {
          const position = index + 1;
          const remaining = letters.length - position;
          const nextLetter = letters[index + 1] || '';
          const canBreak = vowels.test(letter)
            && !vowels.test(nextLetter)
            && position >= 2
            && remaining >= 3
            && position - lastBreak >= 2;
          if (!canBreak) return letter;
          lastBreak = position;
          return `${letter}\u00AD`;
        }).join('');
      });
    }

    function renderLabels() {
      if (!els.labelSheet || (state.activePage !== 'labels' && !document.body.classList.contains('print-labels'))) return;
      const railsKey = preparedProject?.project === state.project
        ? preparedProject.parts.rails
        : JSON.stringify(state.project.rails);
      const settings = JSON.stringify([state.labelHeight, state.labelFont, state.labelFontWeight, state.labelIconPlacement, state.labelCornerStyle, state.configLocked]);
      if (railsKey === renderedLabelsRails && settings === renderedLabelsSettings) return;
      renderedLabelsRails = railsKey;
      renderedLabelsSettings = settings;
      const labelHeight = clamp(parseFloat(state.labelHeight) || 45, 24, 60);
      state.labelHeight = labelHeight;
      els.labelSheet.style.setProperty('--label-height', `${labelHeight}mm`);
      const labelFont = LABEL_FONT_STACKS[state.labelFont] ? state.labelFont : 'manrope';
      state.labelFont = labelFont;
      els.labelSheet.style.setProperty('--label-font-family', LABEL_FONT_STACKS[labelFont]);
      const labelFontWeight = LABEL_FONT_WEIGHTS.includes(Number(state.labelFontWeight))
        ? Number(state.labelFontWeight)
        : 400;
      state.labelFontWeight = labelFontWeight;
      els.labelSheet.style.setProperty('--label-font-weight', labelFontWeight);
      els.labelSheet.style.setProperty('--label-font-stroke', labelFontWeight === 700 ? '.08mm' : '0');
      const labelIconPlacement = LABEL_ICON_PLACEMENTS.includes(state.labelIconPlacement)
        ? state.labelIconPlacement
        : 'top';
      state.labelIconPlacement = labelIconPlacement;
      els.labelSheet.classList.toggle('label-icon-top-background', labelIconPlacement === 'top-background');
      els.labelSheet.classList.toggle('label-icon-background', labelIconPlacement === 'background');
      els.labelSheet.classList.toggle('label-icon-hidden', labelIconPlacement === 'hidden');
      const labelCornerStyle = LABEL_CORNER_STYLES.includes(state.labelCornerStyle)
        ? state.labelCornerStyle
        : 'straight';
      state.labelCornerStyle = labelCornerStyle;
      els.labelSheet.classList.toggle('label-corners-all', labelCornerStyle === 'all');
      els.labelSheet.classList.toggle('label-corners-bottom', labelCornerStyle === 'bottom');
      const equipment = state.project.rails.flatMap(rail => rail.devices
        .slice()
        .sort((left, right) => left.start - right.start)
        .map(device => ({ rail, device })));
      const sections = [];

      if (equipment.length) {
        sections.push(`
          <section class="label-section">
            <div class="label-grid">${equipment.map(({ rail, device }) => equipmentLabelHtml(device, rail, 'plastron')).join('')}</div>
          </section>`);
      }

      const total = equipment.length;
      els.printLabels.disabled = total === 0;
      els.labelSheet.innerHTML = `
        <header class="label-sheet-header">
          <div>
            <h2>Маркировка электрического щита</h2>
            <p>Размер: 17,5 мм на модуль × ${formatNumber(labelHeight)} мм · выставлять резак по угловым меткам</p>
          </div>
          <span class="label-sheet-meta">A4 альбом · масштаб 100%</span>
        </header>
        ${sections.join('') || '<div class="labels-empty">Добавьте оборудование в щит,<br>чтобы сформировать маркировку пластронов</div>'}`;
    }

    async function printLabelSheet() {
      if (els.printLabels.disabled) return;
      document.body.classList.add('print-labels');
      renderLabels();
      if (document.fonts?.ready) await document.fonts.ready;
      requestAnimationFrame(() => requestAnimationFrame(() => window.print()));
    }

    function updateLabelHeight(event) {
      const parsed = parseFloat(els.labelHeight.value);
      if (!Number.isFinite(parsed)) return;
      state.labelHeight = clamp(parsed, 24, 60);
      if (event?.type === 'change') els.labelHeight.value = String(state.labelHeight);
      storage.write(LABEL_HEIGHT_STORAGE_KEY, String(state.labelHeight));
      renderLabels();
    }

    function updateLabelFont() {
      state.labelFont = LABEL_FONT_STACKS[els.labelFont.value] ? els.labelFont.value : 'manrope';
      els.labelFont.value = state.labelFont;
      storage.write(LABEL_FONT_STORAGE_KEY, state.labelFont);
      renderLabels();
    }

    function updateLabelFontWeight() {
      const fontWeight = Number(els.labelFontWeight.value);
      state.labelFontWeight = LABEL_FONT_WEIGHTS.includes(fontWeight) ? fontWeight : 400;
      els.labelFontWeight.value = String(state.labelFontWeight);
      storage.write(LABEL_FONT_WEIGHT_STORAGE_KEY, String(state.labelFontWeight));
      renderLabels();
    }

    function updateLabelIconPlacement() {
      const placement = els.labelIconPlacement.value;
      state.labelIconPlacement = LABEL_ICON_PLACEMENTS.includes(placement) ? placement : 'top';
      els.labelIconPlacement.value = state.labelIconPlacement;
      storage.write(LABEL_ICON_PLACEMENT_STORAGE_KEY, state.labelIconPlacement);
      renderLabels();
    }

    function updateLabelCornerStyle() {
      const cornerStyle = els.labelCornerStyle.value;
      state.labelCornerStyle = LABEL_CORNER_STYLES.includes(cornerStyle) ? cornerStyle : 'straight';
      els.labelCornerStyle.value = state.labelCornerStyle;
      storage.write(LABEL_CORNER_STYLE_STORAGE_KEY, state.labelCornerStyle);
      renderLabels();
    }

    function activateEquipmentLabel(event) {
      const label = event.target.closest('[data-label-device]');
      if (!label || isConfigLocked()) return;
      editDevice(label.dataset.labelDevice);
    }

    function activateEquipmentLabelFromKeyboard(event) {
      if (event.key !== 'Enter' && event.key !== ' ') return;
      const label = event.target.closest('[data-label-device]');
      if (!label || isConfigLocked()) return;
      event.preventDefault();
      editDevice(label.dataset.labelDevice);
    }

    function updateDeviceTextOverflow() {
      const items = Array.from(getBoardElements().devices.values(), device => ({ device, description: device.querySelector('small') }))
        .filter(item => item.description);
      for (const { description } of items) {
        description.classList.remove('is-overflowing');
        description.style.maxHeight = '';
      }
      const fitted = [];
      for (const { device, description } of items) {
        if (device.getBoundingClientRect().width < 93) continue;
        if (description.scrollHeight <= description.clientHeight + 1 && description.scrollWidth <= description.clientWidth + 1) continue;
        const lineHeight = parseFloat(getComputedStyle(description).lineHeight) || 12;
        const fittedLines = Math.max(1, Math.floor((description.clientHeight - 3) / lineHeight));
        fitted.push({ description, height: fittedLines * lineHeight + 2 });
      }
      for (const { description, height } of fitted) {
        description.style.maxHeight = `${height}px`;
        description.classList.add('is-overflowing');
      }
    }

    function renderSelectors() {
      els.targetRail.innerHTML = state.project.rails
        .map((rail, index) => `<option value="${escapeAttr(rail.id)}">${escapeHtml(rail.name)} - ряд ${index + 1} из ${state.project.rails.length}</option>`)
        .join('');
    }

    function renderIcons() {
      if (!els.deviceModal.classList.contains('open')) return;
      buildMdiIconSearchIndex();
      const query = String(els.iconSearch?.value || '').trim().toLowerCase();
      const selected = normalizeIconName(state.selectedIcon);
      syncSelectedIconPreview();
      const names = filterMdiIcons(query);
      const listKey = `${query}::${names.length}`;
      if (query === lastRenderedIconQuery && selected !== lastRenderedSelectedIcon && listKey === lastRenderedIconListKey) {
        if (syncSelectedIconOption()) return;
      }
      if (query === lastRenderedIconQuery && selected === lastRenderedSelectedIcon && listKey === lastRenderedIconListKey) {
        return;
      }
      disconnectIconObserver();
      els.iconGridItems.innerHTML = '';
      els.iconGridScroll.scrollTop = 0;
      syncIconGridChrome();
      const sentinel = document.createElement('div');
      sentinel.className = 'icon-sentinel';
      iconRenderState = {
        names,
        selected,
        renderedCount: 0,
        sentinel
      };
      appendIconBatch();
      if (iconRenderState && iconRenderState.renderedCount < names.length) {
        iconGridObserver = new IntersectionObserver(entries => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            appendIconBatch();
          }
        }, {
          root: els.iconGridScroll,
          rootMargin: '220px 0px',
          threshold: 0
        });
        iconGridObserver.observe(sentinel);
      }
      lastRenderedIconQuery = query;
      lastRenderedSelectedIcon = selected;
      lastRenderedIconListKey = listKey;
    }

    function syncSelectedIconOption() {
      const selected = normalizeIconName(state.selectedIcon);
      syncSelectedIconPreview();
      if (selected === lastRenderedSelectedIcon) return true;
      els.iconGridItems.querySelectorAll('.icon-option.selected').forEach(button => button.classList.remove('selected'));
      const next = els.iconGridItems.querySelector(`[data-icon="${CSS.escape(selected)}"]`);
      if (!next) return false;
      next.classList.add('selected');
      lastRenderedSelectedIcon = selected;
      return true;
    }

    function renderRails({ board = true, consumers = true } = {}) {
      els.rails.dataset.mobileView = state.mobileView;
      if (board) {
        const markup = `
          <section class="board" style="--board-slots:${MISTRAL_SLOTS_PER_ROW}">
            <svg class="wire-layer" data-wire-layer aria-label="Слой проводов"></svg>
            <svg class="wire-layer wire-overlay-layer" data-wire-overlay-layer aria-label="Активный слой проводов"></svg>
            <div class="board-rows">
              ${terminalRowHtml('top')}
              ${state.project.rails.map((rail, index) => {
                const free = Math.max(0, rail.slots - rail.devices.reduce((sum, device) => sum + device.width, 0));
                return `
                  <section class="rail" data-rail="${escapeAttr(rail.id)}" draggable="true" style="--slots:${rail.slots}">
                    <header class="rail-head">
                      <div class="rail-meta">
                        <button class="rail-name-button" type="button" data-edit-rail="${escapeAttr(rail.id)}">${escapeHtml(rail.name)}</button>
                        <span class="rail-free-slots">${free === 0 ? 'Нет свободных слотов' : `Свободно ${free} из ${rail.slots}`}</span>
                      </div>
                    </header>
                    <div class="rail-body" data-rail-body="${escapeAttr(rail.id)}">
                      <div class="slot-hover"></div>
                      <div class="slot-index">${Array.from({ length: rail.slots }, (_, i) => `<span>${i + 1}</span>`).join('')}</div>
                      ${rail.devices.map(device => `${occupiedZoneHtml(device)}${deviceHtml(device, rail.slots)}${phaseStripHtml(device)}`).join('')}
                    </div>
                  </section>
                `;
              }).join('')}
              ${terminalRowHtml('bottom')}
            </div>
            <button class="floating-add board-add-floating" type="button" data-add-rail title="Добавить ряд" aria-label="Добавить ряд">
              ${mdiIcon('mdi-plus')}
            </button>
          </section>
        `;
        const previous = els.rails.querySelector('.board');
        if (previous) previous.outerHTML = markup.trim();
        else els.rails.insertAdjacentHTML('afterbegin', markup.trim());
        boardElements = null;
      }
      if (consumers) {
        const previous = els.rails.querySelector('.consumers-panel');
        if (previous) previous.outerHTML = consumersPanelHtml().trim();
        else els.rails.insertAdjacentHTML('beforeend', consumersPanelHtml().trim());
      }
      syncBoardSelection();
      syncPhaseFilterButtons();
      syncWirePendingDevice();
    }

    function syncWireControls() {
      if (!state.wiresVisible && state.wireMode) state.wireMode = false;
      const selected = state.wiresVisible ? findWire(state.selectedWireId) : null;
      const showColors = state.wiresVisible && (state.wireMode || Boolean(selected));
      els.wireTools?.classList.toggle('show-colors', showColors);
      els.wireVisibilityToggle?.classList.toggle('active', state.wiresVisible);
      els.wireVisibilityToggle?.setAttribute('aria-pressed', String(state.wiresVisible));
      els.wireVisibilityToggle?.setAttribute('title', state.wiresVisible ? 'Скрыть провода' : 'Показать провода');
      els.wireVisibilityToggle?.setAttribute('aria-label', state.wiresVisible ? 'Скрыть провода' : 'Показать провода');
      const visibilityIcon = els.wireVisibilityToggle?.querySelector('.mdi');
      visibilityIcon?.classList.toggle('mdi-eye-outline', state.wiresVisible);
      visibilityIcon?.classList.toggle('mdi-eye-off-outline', !state.wiresVisible);
      els.wireModeToggle.disabled = state.configLocked || !state.wiresVisible;
      els.wireModeToggle.setAttribute('aria-disabled', String(state.configLocked || !state.wiresVisible));
      els.wireModeToggle?.classList.toggle('active', state.wireMode);
      els.wireModeToggle?.setAttribute('aria-pressed', String(state.wireMode));
      const activeColor = normalizeWireColor(selected?.color || state.wireColor);
      els.wireColorButtons.forEach(button => {
        button.disabled = state.configLocked || !showColors;
        button.setAttribute('aria-disabled', String(state.configLocked || !showColors));
        const active = normalizeWireColor(button.dataset.wireColor) === activeColor;
        button.classList.toggle('active', active);
        button.setAttribute('aria-pressed', String(active));
      });
    }

    function syncWirePendingDevice() {
      els.rails.querySelectorAll('.wire-pending-device').forEach(element => {
        element.classList.remove('wire-pending-device');
      });
      if (!state.pendingWireDeviceId) return;
      els.rails.querySelector(`[data-device="${CSS.escape(state.pendingWireDeviceId)}"]`)?.classList.add('wire-pending-device');
      els.rails.querySelector(`[data-terminal="${CSS.escape(state.pendingWireDeviceId)}"]`)?.classList.add('wire-pending-device');
    }

    function findWire(id) {
      return getProjectIndexes().wires.get(id) || null;
    }

    function capturePointerSafely(element, pointerId) {
      try {
        element?.setPointerCapture?.(pointerId);
      } catch {
        // Window-level listeners below still keep the drag working.
      }
    }

    function deviceCenterInBoard(deviceId, boardRect) {
      const deviceEl = getBoardElements().devices.get(deviceId);
      if (!deviceEl) return null;
      const rect = deviceEl.getBoundingClientRect();
      return {
        x: rect.left - boardRect.left + rect.width / 2,
        y: rect.top - boardRect.top + rect.height / 2
      };
    }

    function deviceRectInBoard(deviceId, boardRect) {
      const deviceEl = getBoardElements().devices.get(deviceId);
      if (!deviceEl) return null;
      const rect = deviceEl.getBoundingClientRect();
      return {
        left: rect.left - boardRect.left,
        top: rect.top - boardRect.top,
        width: rect.width,
        height: rect.height,
        right: rect.right - boardRect.left,
        bottom: rect.bottom - boardRect.top,
        centerX: rect.left - boardRect.left + rect.width / 2,
        centerY: rect.top - boardRect.top + rect.height / 2
      };
    }

    function connectableElement(id) {
      const elements = getBoardElements();
      return elements.devices.get(id) || elements.terminals.get(id) || null;
    }

    function connectableRectInBoard(id, boardRect, rectCache = null) {
      if (rectCache?.has(id)) return rectCache.get(id);
      const element = connectableElement(id);
      if (!element) return null;
      const rect = element.getBoundingClientRect();
      const result = {
        left: rect.left - boardRect.left,
        top: rect.top - boardRect.top,
        width: rect.width,
        height: rect.height,
        right: rect.right - boardRect.left,
        bottom: rect.bottom - boardRect.top,
        centerX: rect.left - boardRect.left + rect.width / 2,
        centerY: rect.top - boardRect.top + rect.height / 2
      };
      rectCache?.set(id, result);
      return result;
    }

    function snapPointToConnectableFrame(endpointId, boardRect, point, rectCache = null) {
      const rect = connectableRectInBoard(endpointId, boardRect, rectCache);
      if (!rect) return null;
      const clampedX = clamp(point.x, rect.left, rect.right);
      const clampedY = clamp(point.y, rect.top, rect.bottom);
      const distances = [
        { edge: 'left', value: Math.abs(point.x - rect.left) },
        { edge: 'right', value: Math.abs(point.x - rect.right) },
        { edge: 'top', value: Math.abs(point.y - rect.top) },
        { edge: 'bottom', value: Math.abs(point.y - rect.bottom) }
      ].sort((a, b) => a.value - b.value);
      const edge = distances[0]?.edge || 'right';
      const snapped = {
        left: { x: rect.left, y: clamp(snapValueToWireGridY(clampedY), rect.top, rect.bottom) },
        right: { x: rect.right, y: clamp(snapValueToWireGridY(clampedY), rect.top, rect.bottom) },
        top: { x: clamp(snapValueToWireGridX(clampedX), rect.left, rect.right), y: rect.top },
        bottom: { x: clamp(snapValueToWireGridX(clampedX), rect.left, rect.right), y: rect.bottom }
      }[edge];
      return {
        point: snapped,
        offset: normalizeWirePoint({
          dx: snapped.x - rect.centerX,
          dy: snapped.y - rect.centerY
        })
      };
    }

    function snapPointToDeviceFrame(deviceId, boardRect, point) {
      return snapPointToConnectableFrame(deviceId, boardRect, point);
    }

    function wireEndpointPosition(wire, endpoint, boardRect, rectCache = null) {
      const endpointId = endpoint === 'from' ? wire.fromDeviceId : wire.toDeviceId;
      const rect = connectableRectInBoard(endpointId, boardRect, rectCache);
      if (!rect) return null;
      const offset = wire[endpoint] || { dx: 0, dy: 0 };
      const raw = {
        x: rect.centerX + (Number(offset.dx) || 0),
        y: rect.centerY + (Number(offset.dy) || 0)
      };
      return snapPointToConnectableFrame(endpointId, boardRect, raw, rectCache)?.point || raw;
    }

    function wireMidpoint(from, to) {
      return {
        x: (from.x + to.x) / 2,
        y: (from.y + to.y) / 2
      };
    }

    function wireBendPositions(wire, from, to) {
      const midpoint = wireMidpoint(from, to);
      return normalizeWireBends(wire.bends).map((bend, index) => ({
        index,
        x: midpoint.x + bend.dx,
        y: midpoint.y + bend.dy
      }));
    }

    function wirePathD(points) {
      if (!points.length) return '';
      if (points.length === 1) return `M ${points[0].x} ${points[0].y}`;
      const radius = 18;
      let path = `M ${points[0].x} ${points[0].y}`;

      for (let index = 1; index < points.length - 1; index++) {
        const prev = points[index - 1];
        const current = points[index];
        const next = points[index + 1];
        const prevLength = Math.hypot(current.x - prev.x, current.y - prev.y);
        const nextLength = Math.hypot(next.x - current.x, next.y - current.y);
        const cornerRadius = Math.min(radius, prevLength / 2, nextLength / 2);

        if (cornerRadius < 1) {
          path += ` L ${current.x} ${current.y}`;
          continue;
        }

        const before = {
          x: current.x - ((current.x - prev.x) / prevLength) * cornerRadius,
          y: current.y - ((current.y - prev.y) / prevLength) * cornerRadius
        };
        const after = {
          x: current.x + ((next.x - current.x) / nextLength) * cornerRadius,
          y: current.y + ((next.y - current.y) / nextLength) * cornerRadius
        };
        path += ` L ${before.x} ${before.y} Q ${current.x} ${current.y}, ${after.x} ${after.y}`;
      }

      const last = points[points.length - 1];
      return `${path} L ${last.x} ${last.y}`;
    }

    function distancePointToSegment(point, start, end) {
      const dx = end.x - start.x;
      const dy = end.y - start.y;
      const lengthSq = dx * dx + dy * dy;
      if (!lengthSq) return Math.hypot(point.x - start.x, point.y - start.y);
      const t = clamp(((point.x - start.x) * dx + (point.y - start.y) * dy) / lengthSq, 0, 1);
      return Math.hypot(point.x - (start.x + dx * t), point.y - (start.y + dy * t));
    }

    function wireRoutePoints(wire, boardRect, rectCache = null) {
      const from = wireEndpointPosition(wire, 'from', boardRect, rectCache);
      const to = wireEndpointPosition(wire, 'to', boardRect, rectCache);
      if (!from || !to) return null;
      return [from, ...wireBendPositions(wire, from, to), to];
    }

    function wireDistanceToPoint(wire, boardRect, point, rectCache = null) {
      const points = wireRoutePoints(wire, boardRect, rectCache);
      if (!points || points.length < 2) return Infinity;
      return points.slice(0, -1).reduce((minDistance, start, index) => {
        return Math.min(minDistance, distancePointToSegment(point, start, points[index + 1]));
      }, Infinity);
    }

    function sameWireCandidateList(left, right) {
      return left.length === right.length && left.every((id, index) => id === right[index]);
    }

    function wireCandidatesAtPoint(board, clientX, clientY, radius = 28) {
      const boardRect = board.getBoundingClientRect();
      const point = {
        x: clientX - boardRect.left,
        y: clientY - boardRect.top
      };
      const rectCache = new Map();
      return state.project.wires
        .map(wire => ({ wire, distance: wireDistanceToPoint(wire, boardRect, point, rectCache) }))
        .filter(candidate => candidate.distance <= radius)
        .sort((a, b) => a.distance - b.distance);
    }

    function selectWireAtPoint(event, radius = WIRE_SELECTION_RADIUS) {
      const board = event.target.closest('.board') || els.rails.querySelector('.board');
      if (!board) return false;
      const candidates = wireCandidatesAtPoint(board, event.clientX, event.clientY, radius);
      if (!candidates.length) return false;
      const ids = candidates.map(candidate => candidate.wire.id);
      const cycle = state.wireSelectionCycle || { ids: [], index: -1, x: 0, y: 0, time: 0 };
      const closeToPreviousClick = Math.hypot(event.clientX - cycle.x, event.clientY - cycle.y) <= WIRE_SELECTION_NEAR_CLICK_RADIUS;
      const currentIndex = ids.indexOf(state.selectedWireId);
      const canCycle = candidates.length > 1 && closeToPreviousClick && Date.now() - cycle.time < WIRE_SELECTION_CYCLE_TIMEOUT;
      const canContinueStoredCycle = canCycle && sameWireCandidateList(ids, cycle.ids || []);
      const index = canContinueStoredCycle
        ? (cycle.index + 1) % candidates.length
        : canCycle && currentIndex >= 0
          ? (currentIndex + 1) % candidates.length
          : 0;
      state.wireSelectionCycle = {
        ids,
        index,
        x: event.clientX,
        y: event.clientY,
        time: Date.now()
      };
      selectWire(candidates[index].wire.id);
      setHoveredWire(candidates[index].wire.id);
      return true;
    }

    let pendingWireLayerFrame = 0;

    function scheduleWireLayerFrame() {
      if (pendingWireLayerFrame) return;
      pendingWireLayerFrame = requestAnimationFrame(() => {
        pendingWireLayerFrame = 0;
        updateWireLayer();
      });
    }

    function updateWireLayer() {
      const layer = els.rails.querySelector('[data-wire-layer]');
      const overlayLayer = els.rails.querySelector('[data-wire-overlay-layer]');
      const board = layer?.closest('.board');
      if (!layer || !overlayLayer || !board) return;
      if (!state.wiresVisible) {
        layer.innerHTML = '';
        overlayLayer.innerHTML = '';
        return;
      }
      const boardRect = board.getBoundingClientRect();
      const rectCache = new Map();
      const renderItems = [];
      const layerPadding = WIRE_LAYER_BLEED;
      const bounds = {
        minX: -layerPadding,
        minY: -layerPadding,
        maxX: boardRect.width + layerPadding,
        maxY: boardRect.height + layerPadding
      };
      const wiresForRendering = [...state.project.wires].sort((a, b) => {
        const priority = wire => state.selectedWireId === wire.id ? 2 : state.hoveredWireId === wire.id ? 1 : 0;
        return priority(a) - priority(b);
      });
      wiresForRendering.forEach(wire => {
        const from = wireEndpointPosition(wire, 'from', boardRect, rectCache);
        const to = wireEndpointPosition(wire, 'to', boardRect, rectCache);
        if (!from || !to) return;
        const bends = wireBendPositions(wire, from, to);
        const points = [from, ...bends, to];
        const d = wirePathD(points);
        const selected = state.selectedWireId === wire.id;
        const hovered = state.hoveredWireId === wire.id;
        const color = escapeAttr(wireColorValue(wire.color));
        const segmentMidpoints = points.slice(0, -1)
          .map((point, index) => {
            const next = points[index + 1];
            return {
              x: (point.x + next.x) / 2,
              y: (point.y + next.y) / 2,
              length: Math.hypot(next.x - point.x, next.y - point.y)
            };
          })
          .filter(segment => segment.length >= MIN_WIRE_BEND_SEGMENT_LENGTH);
        [...points, ...segmentMidpoints].forEach(point => {
          bounds.minX = Math.min(bounds.minX, point.x - layerPadding);
          bounds.minY = Math.min(bounds.minY, point.y - layerPadding);
          bounds.maxX = Math.max(bounds.maxX, point.x + layerPadding);
          bounds.maxY = Math.max(bounds.maxY, point.y + layerPadding);
        });
        renderItems.push({ wire, from, to, bends, d, selected, hovered, color, segmentMidpoints });
      });
      const layerX = Math.floor(bounds.minX);
      const layerY = Math.floor(bounds.minY);
      const layerWidth = Math.ceil(bounds.maxX - bounds.minX);
      const layerHeight = Math.ceil(bounds.maxY - bounds.minY);
      [layer, overlayLayer].forEach(svg => {
        svg.style.left = `${layerX}px`;
        svg.style.top = `${layerY}px`;
        svg.style.width = `${layerWidth}px`;
        svg.style.height = `${layerHeight}px`;
        svg.setAttribute('viewBox', `${layerX} ${layerY} ${layerWidth} ${layerHeight}`);
        svg.setAttribute('width', layerWidth);
        svg.setAttribute('height', layerHeight);
      });
      const baseParts = [];
      const overlayParts = [];
      renderItems.forEach(({ wire, from, to, bends, d, selected, hovered, color, segmentMidpoints }) => {
        const dimmed = state.selectedWireId && !selected;
        const pathClass = `wire-path${dimmed ? ' dimmed' : ''}`;
        const activePathClass = `wire-path ${selected ? 'selected' : 'hovered'}${dimmed ? ' dimmed' : ''}`;
        baseParts.push(`
          <g data-wire="${escapeAttr(wire.id)}" style="--wire-color:${escapeAttr(wireColorValue(wire.color))}">
            ${selected || hovered ? '' : `<path class="wire-hit-path" data-wire-move="${escapeAttr(wire.id)}" d="${escapeAttr(d)}"></path><path class="${pathClass}" data-wire-move="${escapeAttr(wire.id)}" d="${escapeAttr(d)}"></path>`}
          </g>
        `);
        overlayParts.push(`
          <g data-wire="${escapeAttr(wire.id)}" style="--wire-color:${color}">
            ${selected || hovered ? `<path class="wire-hit-path ${selected ? 'selected' : 'hovered'}" data-wire-move="${escapeAttr(wire.id)}" d="${escapeAttr(d)}"></path>` : ''}
            ${selected || hovered ? `<path class="${activePathClass}" data-wire-move="${escapeAttr(wire.id)}" d="${escapeAttr(d)}"></path>` : ''}
            <circle class="wire-endpoint${dimmed ? ' dimmed' : ''}" cx="${from.x}" cy="${from.y}" r="4"></circle>
            <circle class="wire-endpoint${dimmed ? ' dimmed' : ''}" cx="${to.x}" cy="${to.y}" r="4"></circle>
            ${selected ? `
              <circle class="wire-handle-hit" data-wire-end="${escapeAttr(wire.id)}" data-wire-endpoint="from" cx="${from.x}" cy="${from.y}" r="18"></circle>
              <circle class="wire-handle-hit" data-wire-end="${escapeAttr(wire.id)}" data-wire-endpoint="to" cx="${to.x}" cy="${to.y}" r="18"></circle>
              <circle class="wire-handle" data-wire-end="${escapeAttr(wire.id)}" data-wire-endpoint="from" cx="${from.x}" cy="${from.y}" r="4"></circle>
              <circle class="wire-handle" data-wire-end="${escapeAttr(wire.id)}" data-wire-endpoint="to" cx="${to.x}" cy="${to.y}" r="4"></circle>
            ` : ''}
            ${selected ? bends.map(bend => `
              <circle class="wire-bend-hit" data-wire-bend="${escapeAttr(wire.id)}" data-wire-bend-index="${bend.index}" cx="${bend.x}" cy="${bend.y}" r="15"></circle>
              <circle class="wire-bend-handle" data-wire-bend="${escapeAttr(wire.id)}" data-wire-bend-index="${bend.index}" cx="${bend.x}" cy="${bend.y}" r="4"></circle>
            `).join('') : ''}
            ${selected ? segmentMidpoints.map(point => `
              <circle class="wire-bend-add-hit" data-wire-add-bend="${escapeAttr(wire.id)}" cx="${point.x}" cy="${point.y}" r="14"></circle>
              <circle class="wire-bend-add" cx="${point.x}" cy="${point.y}" r="5"></circle>
              <path class="wire-bend-add-mark" d="M ${point.x - 2} ${point.y} L ${point.x + 2} ${point.y} M ${point.x} ${point.y - 2} L ${point.x} ${point.y + 2}"></path>
            `).join('') : ''}
          </g>
        `);
      });
      layer.innerHTML = baseParts.join('');
      overlayLayer.innerHTML = overlayParts.join('');
    }

    function setMobileView(view) {
      state.mobileView = view === 'consumers' ? 'consumers' : 'board';
      els.rails.dataset.mobileView = state.mobileView;
      els.mobileViewTabs.querySelectorAll('[data-mobile-view-tab]').forEach(button => {
        const active = button.dataset.mobileViewTab === state.mobileView;
        button.classList.toggle('active', active);
        button.setAttribute('aria-selected', String(active));
      });
      els.canvasWrap.scrollLeft = 0;
    }

    function consumersPanelHtml() {
      const groups = [];
      const bySection = new Map();
      for (const consumer of state.project.consumers) {
        if (!bySection.has(consumer.section)) {
          const group = { name: consumer.section, consumers: [] };
          bySection.set(consumer.section, group);
          groups.push(group);
        }
        bySection.get(consumer.section).consumers.push(consumer);
      }

      return `
        <aside class="consumers-panel" aria-label="Потребители">
          <div class="consumer-sections">
            ${groups.length ? groups.map(group => {
              const collapsed = state.collapsedConsumerSections.has(group.name);
              const totalPower = group.consumers.reduce((sum, consumer) => sum + consumer.power, 0);
              const unlinkedConsumers = group.consumers.filter(consumer => !findDeviceByConsumer(consumer.id));
              const warningText = `Не связано с оборудованием: ${unlinkedConsumers.length}`;
              return `
              <section class="consumer-section ${collapsed ? 'collapsed' : ''}" data-consumer-section="${escapeAttr(group.name)}">
                <header class="consumer-section-title" data-consumer-group-drag draggable="${state.configLocked ? 'false' : 'true'}">
                  <button class="consumer-section-toggle" type="button" data-toggle-consumer-section="${escapeAttr(group.name)}" aria-expanded="${!collapsed}">
                    <span class="consumer-section-name" title="${escapeAttr(group.name)}">${escapeHtml(group.name)}</span>
                    <span class="consumer-section-meta">
                      ${unlinkedConsumers.length ? `<span class="consumer-section-warning" role="img" aria-label="${escapeAttr(warningText)}" title="${escapeAttr(warningText)}">${mdiIcon('mdi-alert-outline')}</span>` : ''}
                      ${totalPower > 0 ? `<span class="consumer-section-summary">${formatPower(totalPower)}</span>` : ''}
                    </span>
                    ${mdiIcon('mdi-chevron-down', 'consumer-section-chevron')}
                  </button>
                </header>
                <div class="consumer-list">
                  ${group.consumers.map(consumer => consumerHtml(consumer)).join('')}
                </div>
              </section>
            `;
            }).join('') : `
              <div class="consumer-empty">
                Добавьте первого потребителя кнопкой «+»
              </div>
            `}
          </div>
          <button class="floating-add consumer-add-floating" type="button" data-add-consumer title="Добавить потребителя" aria-label="Добавить потребителя">
            ${mdiIcon('mdi-plus')}
          </button>
        </aside>
      `;
    }

    function consumerHtml(consumer) {
      const powerText = consumer.power ? formatPower(consumer.power) : '—';
      const linkedDevice = findDeviceByConsumer(consumer.id);
      return `
        <article class="consumer-card" data-consumer="${escapeAttr(consumer.id)}" draggable="${state.configLocked ? 'false' : 'true'}">
          <strong title="${escapeAttr(consumer.name)}">${escapeHtml(consumer.name)}</strong>
          <span class="consumer-power">${powerText}${linkedDevice ? `<span class="device-consumer-pill consumer-device-pill" title="${escapeAttr(linkedDevice.device.title || 'Без имени')}">${escapeHtml(linkedDevice.device.title || 'Без имени')}</span>` : ''}</span>
        </article>
      `;
    }

    function consumersForDevice(device) {
      const ids = normalizeDeviceConsumerIds(device?.consumerIds);
      return ids
        .map(id => findConsumer(id))
        .filter(Boolean);
    }

    function findDeviceByConsumer(consumerId) {
      return getProjectIndexes().deviceByConsumer.get(consumerId) || null;
    }

    const numberFormatter = new Intl.NumberFormat('ru-RU', { maximumFractionDigits: 2 });

    function formatNumber(value) {
      return numberFormatter.format(Number(value) || 0);
    }

    function formatPower(value) {
      const watts = Math.max(0, Number(value) || 0);
      return watts > 1000
        ? `${formatNumber(watts / 1000)} кВт`
        : `${formatNumber(watts)} Вт`;
    }

    function phaseStripHtml(device) {
      const phases = normalizeDevicePhases(device.phases);
      return `
        <div class="phase-strip" data-phase-strip="${escapeAttr(device.id)}" style="--phase-start:${device.start};--phase-width:${device.width}">
          ${phases.map(phase => `<span class="phase-strip-segment" style="--phase-color:${PHASE_COLORS[phase]}" title="${phase}"></span>`).join('')}
        </div>
      `;
    }

    function occupiedZoneHtml(device) {
      return `<div class="occupied-zone" data-occupied-zone="${escapeAttr(device.id)}" style="--occupied-start:${device.start};--occupied-width:${device.width}"></div>`;
    }

    function deviceHtml(device, slots) {
      const edgeLeft = device.start === 0 ? 4 : 2;
      const edgeRight = device.start + device.width === slots ? 6 : 2;
      const hasDescription = Boolean((device.subtitle || '').trim());
      const visibleSubtitle = device.width >= 2 ? formatFirstLineText(device.subtitle) : formatMultilineText(device.subtitle);
      const isPhaseFiltered = state.phaseFilter && !normalizeDevicePhases(device.phases).includes(state.phaseFilter);
      return `
        <article class="device ${device.width >= 3 ? 'wide-device' : ''} ${state.editingId === device.id ? 'selected' : ''} ${isPhaseFiltered ? 'phase-filtered' : ''}"
          data-device="${escapeAttr(device.id)}"
          data-device-width="${device.width}"
          style="--start:${device.start};--width:${device.width};--device-color:${device.color};--edge-left:${edgeLeft}px;--edge-right:${edgeRight}px">
          <span class="resize-handle left" data-resize="${escapeAttr(device.id)}" data-edge="left"></span>
          ${device.number ? `<span class="device-number-badge">${escapeHtml(device.number)}</span>` : ''}
          ${mdiIcon(device.icon)}
          <div class="text ${hasDescription ? 'has-description' : ''}">
            <strong>${escapeHtml(device.title)}</strong>
            <small>${visibleSubtitle}</small>
          </div>
          <span class="resize-handle right" data-resize="${escapeAttr(device.id)}" data-edge="right"></span>
        </article>
      `;
    }

    function terminalColor(type) {
      return WIRE_COLORS[normalizeTerminalType(type)] || WIRE_COLORS.N;
    }

    function terminalHtml(terminal, row) {
      const type = normalizeTerminalType(terminal.type);
      const selected = state.selectedTerminalId === terminal.id;
      const edgeLeft = terminal.start === 0 ? 6 : 0;
      const edgeRight = terminal.start + terminal.width >= MISTRAL_SLOTS_PER_ROW ? 6 : 0;
      return `
        <div class="terminal-block ${selected ? 'selected' : ''}"
          data-terminal="${escapeAttr(terminal.id)}"
          data-terminal-row-name="${escapeAttr(row)}"
          style="--start:${terminal.start};--width:${terminal.width};--terminal-color:${terminalColor(type)};--edge-left:${edgeLeft}px;--edge-right:${edgeRight}px">
          <span class="resize-handle left" data-terminal-resize="${escapeAttr(terminal.id)}" data-edge="left"></span>
          <span class="terminal-label">${type}</span>
          <span class="resize-handle right" data-terminal-resize="${escapeAttr(terminal.id)}" data-edge="right"></span>
        </div>
      `;
    }

    function terminalRowHtml(row) {
      const items = state.project.terminals?.[row] || [];
      return `
        <div class="terminal-row ${row}" data-terminal-row="${row}" style="--slots:${MISTRAL_SLOTS_PER_ROW}" aria-label="${row === 'top' ? 'Верхний' : 'Нижний'} клеммный ряд">
          ${items.map(item => terminalHtml(item, row)).join('')}
        </div>
      `;
    }

    function escapeHtml(value) {
      return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
    }

    function escapeAttr(value) {
      return escapeHtml(value).replace(/`/g, '&#96;');
    }

    function firstFreeStart(rail, width) {
      for (let start = 0; start <= rail.slots - width; start++) {
        const blocked = rail.devices.some(device => rangesOverlap(start, width, device.start, device.width));
        if (!blocked) return start;
      }
      return clamp(rail.devices.length ? Math.max(...rail.devices.map(d => d.start + d.width)) : 0, 0, rail.slots - width);
    }

    function rangesOverlap(aStart, aWidth, bStart, bWidth) {
      return aStart < bStart + bWidth && bStart < aStart + aWidth;
    }

    function isSlotFree(rail, start, width, ignoreId = null) {
      return !rail.devices.some(device => device.id !== ignoreId && rangesOverlap(start, width, device.start, device.width));
    }

    function findNearestFreeStart(rail, width, desiredStart, ignoreId = null) {
      if (width > rail.slots) return null;
      const maxStart = rail.slots - width;
      const clamped = clamp(desiredStart, 0, maxStart);
      if (isSlotFree(rail, clamped, width, ignoreId)) return clamped;
      for (let distance = 1; distance <= maxStart; distance++) {
        const left = clamped - distance;
        if (left >= 0 && isSlotFree(rail, left, width, ignoreId)) return left;
        const right = clamped + distance;
        if (right <= maxStart && isSlotFree(rail, right, width, ignoreId)) return right;
      }
      return null;
    }

    function findInsertionPlacement(rail, width, desiredStart, ignoreId = null) {
      if (width > rail.slots) return null;
      const maxStart = rail.slots - width;
      const others = rail.devices
        .filter(device => device.id !== ignoreId)
        .slice()
        .sort((a, b) => a.start - b.start);
      let start = clamp(desiredStart, 0, maxStart);
      let insertionIndex = others.findIndex(device => device.start >= start);
      if (insertionIndex === -1) insertionIndex = others.length;

      for (const [index, device] of others.entries()) {
        const end = device.start + device.width;
        if (device.start < start && end > start) {
          start = end;
          insertionIndex = index + 1;
        }
      }

      if (start > maxStart) return null;

      let cursor = start + width;
      const shifts = [];
      for (let index = insertionIndex; index < others.length; index++) {
        const device = others[index];
        const nextStart = device.start < cursor ? cursor : device.start;
        if (nextStart + device.width > rail.slots) {
          return null;
        }
        shifts.push({ id: device.id, start: nextStart });
        cursor = nextStart + device.width;
      }

      return { start, shifts };
    }

    function findReorderPlacementInFullRail(rail, deviceId, desiredStart) {
      const moving = rail.devices.find(device => device.id === deviceId);
      if (!moving) return null;
      const others = rail.devices
        .filter(device => device.id !== deviceId)
        .slice()
        .sort((a, b) => a.start - b.start);

      const desiredMid = desiredStart + moving.width / 2;
      let insertionIndex = others.findIndex(device => desiredMid < device.start + device.width / 2);
      if (insertionIndex === -1) insertionIndex = others.length;

      const ordered = others.slice();
      ordered.splice(insertionIndex, 0, moving);

      let cursor = 0;
      const shifts = [];
      let newStart = 0;

      for (const device of ordered) {
        if (device.id === deviceId) {
          newStart = cursor;
        } else if (device.start !== cursor) {
          shifts.push({ id: device.id, start: cursor });
        }
        cursor += device.width;
      }

      return { start: newStart, shifts };
    }

    function resolveDeviceMovePlacement(rail, deviceId, width, desiredStart, originRailId = null) {
      if (width > rail.slots) return null;
      const filledModules = rail.devices.reduce((sum, device) => sum + (device.id === deviceId ? 0 : device.width), 0) + width;
      const sameRailFull = rail.id === originRailId && filledModules >= rail.slots;
      return (sameRailFull ? findReorderPlacementInFullRail(rail, deviceId, desiredStart) : null)
        || findInsertionPlacement(rail, width, desiredStart, deviceId);
    }

    function applyResizeLayout(rail, deviceId, desiredWidth) {
      const target = rail.devices.find(device => device.id === deviceId);
      if (!target) return null;
      const maxWidth = rail.slots - target.start;
      const requestedWidth = clamp(desiredWidth, 1, maxWidth);
      const rightSide = rail.devices
        .filter(device => device.id !== deviceId)
        .filter(device => device.start >= target.start + target.width)
        .slice()
        .sort((a, b) => a.start - b.start);

      for (let width = requestedWidth; width >= 1; width--) {
        let cursor = target.start + width;
        const nextPositions = [];
        let fits = true;

        for (const device of rightSide) {
          const nextStart = device.start < cursor ? cursor : device.start;
          if (nextStart + device.width > rail.slots) {
            fits = false;
            break;
          }
          nextPositions.push({ id: device.id, start: nextStart });
          cursor = nextStart + device.width;
        }

        if (fits) {
          target.width = width;
          for (const position of nextPositions) {
            const device = rail.devices.find(item => item.id === position.id);
            if (device) device.start = position.start;
          }
          return width;
        }
      }

      return null;
    }

    function applyLeftResizeLayout(rail, deviceId, desiredStart) {
      const target = rail.devices.find(device => device.id === deviceId);
      if (!target) return null;
      const fixedEnd = target.start + target.width;
      const requestedStart = clamp(desiredStart, 0, fixedEnd - 1);
      const others = rail.devices
        .filter(device => device.id !== deviceId)
        .slice()
        .sort((a, b) => a.start - b.start);

      for (let start = requestedStart; start <= fixedEnd - 1; start++) {
        const width = fixedEnd - start;
        let cursor = start;
        const nextPositions = [];
        let fits = true;

        for (let index = others.length - 1; index >= 0; index--) {
          const device = others[index];
          if (device.start >= fixedEnd) continue;
          const end = device.start + device.width;
          const nextStart = end > cursor ? cursor - device.width : device.start;
          if (nextStart < 0) {
            fits = false;
            break;
          }
          nextPositions.push({ id: device.id, start: nextStart });
          cursor = nextStart;
        }

        if (fits) {
          target.start = start;
          target.width = width;
          for (const position of nextPositions) {
            const device = rail.devices.find(item => item.id === position.id);
            if (device) device.start = position.start;
          }
          return { start, width };
        }
      }

      return null;
    }

    function findTerminal(id) {
      return getProjectIndexes().terminals.get(id) || null;
    }

    function terminalItems(row) {
      if (!state.project.terminals) state.project.terminals = normalizeTerminals();
      if (!Array.isArray(state.project.terminals[row])) state.project.terminals[row] = [];
      return state.project.terminals[row];
    }

    function isTerminalSlotFree(row, start, width, ignoreId = null) {
      return !terminalItems(row).some(item => item.id !== ignoreId && rangesOverlap(start, width, item.start, item.width));
    }

    function findNearestFreeTerminalStart(row, width, desiredStart, ignoreId = null) {
      const maxStart = MISTRAL_SLOTS_PER_ROW - width;
      const clamped = clamp(desiredStart, 0, maxStart);
      if (isTerminalSlotFree(row, clamped, width, ignoreId)) return clamped;
      for (let distance = 1; distance <= maxStart; distance++) {
        const left = clamped - distance;
        if (left >= 0 && isTerminalSlotFree(row, left, width, ignoreId)) return left;
        const right = clamped + distance;
        if (right <= maxStart && isTerminalSlotFree(row, right, width, ignoreId)) return right;
      }
      return null;
    }

    function pointToTerminalSlot(clientX, rowElement, width = 1) {
      const rect = rowElement.getBoundingClientRect();
      const raw = Math.floor((clientX - rect.left) / (rect.width / MISTRAL_SLOTS_PER_ROW));
      return clamp(raw, 0, MISTRAL_SLOTS_PER_ROW - width);
    }

    function addTerminal(row, desiredStart) {
      if (isConfigLocked()) return;
      if (!TERMINAL_ROWS.includes(row)) return;
      const type = row === 'bottom' ? 'PE' : 'N';
      const start = findNearestFreeTerminalStart(row, 1, desiredStart);
      if (start === null) {
        setStatus('В этом клеммном ряду нет свободного места.');
        return;
      }
      const terminal = { id: uid(), type, start, width: 1 };
      terminalItems(row).push(terminal);
      state.selectedTerminalId = terminal.id;
      state.editingId = null;
      setStatus(`Клеммник ${type} добавлен.`);
      recordHistory();
      render();
    }

    function setTerminalType(id, type) {
      if (isConfigLocked()) return;
      const found = findTerminal(id);
      if (!found) return;
      found.terminal.type = normalizeTerminalType(type);
      state.selectedTerminalId = id;
      setStatus(`Тип клеммника изменён на ${found.terminal.type}.`);
      recordHistory();
      render();
    }

    function deleteTerminal(id = state.selectedTerminalId) {
      if (isConfigLocked(false) || !id) return false;
      const found = findTerminal(id);
      if (!found) return false;
      state.project.terminals[found.row] = terminalItems(found.row).filter(item => item.id !== id);
      state.project.wires = state.project.wires.filter(wire => wire.fromDeviceId !== id && wire.toDeviceId !== id);
      if (state.selectedTerminalId === id) state.selectedTerminalId = null;
      setStatus('Клеммник удалён.');
      recordHistory();
      render();
      return true;
    }

    function moveTerminalTo(row, id, desiredStart) {
      const found = findTerminal(id);
      if (!found || !TERMINAL_ROWS.includes(row)) return false;
      const start = findNearestFreeTerminalStart(row, found.terminal.width, desiredStart, id);
      if (start === null) return false;
      if (found.row !== row) {
        terminalItems(found.row).splice(terminalItems(found.row).findIndex(item => item.id === id), 1);
        terminalItems(row).push(found.terminal);
        projectIndexes = null;
      }
      found.terminal.start = start;
      return true;
    }

    function resizeTerminal(id, edge, desiredStart, desiredWidth) {
      const found = findTerminal(id);
      if (!found) return false;
      const terminal = found.terminal;
      const nextStart = edge === 'left' ? clamp(desiredStart, 0, terminal.start + terminal.width - 1) : terminal.start;
      const nextWidth = clamp(desiredWidth, 1, MISTRAL_SLOTS_PER_ROW - nextStart);
      if (!isTerminalSlotFree(found.row, nextStart, nextWidth, id)) return false;
      terminal.start = nextStart;
      terminal.width = nextWidth;
      return true;
    }

    function railIndex(railId) {
      return state.project.rails.findIndex(rail => rail.id === railId);
    }

    function resetDeviceForm() {
      els.deviceTitle.value = '';
      els.deviceNumber.value = '';
      els.deviceSubtitle.value = '';
      els.deviceWidth.value = 1;
      syncDevicePhaseInputs([]);
      els.deviceColor.value = DEFAULT_DEVICE_COLOR;
      state.selectedIcon = DEFAULT_DEVICE_ICON;
      syncDeviceColorPreview();
      closeColorPopover();
      if (els.iconSearch) els.iconSearch.value = '';
      lastRenderedIconQuery = '';
      lastRenderedSelectedIcon = '';
      lastRenderedIconListKey = '';
      disconnectIconObserver();
      iconRenderState = null;
      renderColorPalette();
    }

    function openDeviceModal(options = {}) {
      if (isConfigLocked()) return;
      const rail = state.project.rails.find(item => item.id === options.railId) || state.project.rails[0];
      if (!rail) return;
      const start = clamp(options.start ?? 0, 0, rail.slots - 1);
      state.pendingPlacement = { railId: rail.id, start };
      state.editingId = options.deviceId || null;
      renderSelectors();
      els.targetRail.value = rail.id;

      if (options.deviceId) {
        const found = findDevice(options.deviceId);
        if (!found) return;
        els.deviceTitle.value = found.device.title;
        els.deviceNumber.value = found.device.number;
        els.deviceSubtitle.value = found.device.subtitle;
        els.deviceWidth.value = found.device.width;
        syncDevicePhaseInputs(found.device.phases);
        els.deviceColor.value = normalizeDeviceColor(found.device.color);
        state.selectedIcon = normalizeIconName(found.device.icon);
        renderColorPalette();
        syncDeviceColorPreview();
        state.pendingPlacement = { railId: found.rail.id, start: found.device.start };
        els.addDevice.style.display = 'none';
        els.applyDevice.style.display = '';
        els.deleteDeviceModal.style.display = '';
        els.placementInfo.style.display = 'none';
        renderDeviceConsumerPicker(found.device.consumerIds);
      } else {
        resetDeviceForm();
        els.addDevice.style.display = '';
        els.applyDevice.style.display = 'none';
        els.deleteDeviceModal.style.display = 'none';
        els.placementInfo.style.display = 'none';
        renderDeviceConsumerPicker([]);
      }

      els.deviceWidth.max = String(rail.slots);
      openModal(els.deviceModal);
      renderIcons();
      setTimeout(() => els.deviceTitle.focus(), 0);
    }

    function closeDeviceModal(renderProject = true) {
      closeModal(els.deviceModal);
      closeColorPopover();
      if (els.iconSearch) els.iconSearch.value = '';
      lastRenderedIconQuery = '';
      lastRenderedIconListKey = '';
      state.pendingPlacement = null;
      state.editingId = null;
      if (renderProject) render();
    }

    function openRailModal(railId) {
      if (isConfigLocked()) return;
      const rail = state.project.rails.find(item => item.id === railId);
      if (!rail) return;
      state.editingRailId = railId;
      els.railNameInput.value = rail.name;
      els.railSlotsInput.value = rail.slots;
      els.deleteRailModal.disabled = state.project.rails.length <= 1;
      els.deleteRailModal.setAttribute('aria-disabled', String(state.project.rails.length <= 1));
      els.deleteRailModal.title = state.project.rails.length <= 1 ? 'Нельзя удалить последний ряд' : 'Удалить ряд';
      openModal(els.railModal);
      setTimeout(() => els.railNameInput.focus(), 0);
    }

    function closeRailModal() {
      closeModal(els.railModal);
      state.editingRailId = null;
    }

    function addRail() {
      if (isConfigLocked()) return;
      state.project.rails.push({
        id: uid(),
        name: defaultRailName(state.project.rails.length),
        slots: MISTRAL_SLOTS_PER_ROW,
        devices: []
      });
      setStatus('Ряд добавлен');
      recordHistory();
      render();
    }

    function findConsumer(id) {
      return getProjectIndexes().consumers.get(id) || null;
    }

    function consumerSections() {
      return [...new Set(state.project.consumers.map(consumer => consumer.section))];
    }

    function openConsumerModal(id = null, suggestedSection = '') {
      if (isConfigLocked()) return;
      hideContextMenu();
      const consumer = id ? findConsumer(id) : null;
      state.editingConsumerId = consumer?.id || null;
      els.consumerSectionOptions.innerHTML = consumerSections()
        .map(section => `<option value="${escapeAttr(section)}"></option>`)
        .join('');
      els.consumerSection.value = consumer?.section || suggestedSection || consumerSections()[0] || 'Без раздела';
      els.consumerName.value = consumer?.name || '';
      els.consumerPower.value = consumer?.power || 0;
      els.saveConsumer.textContent = consumer ? 'Сохранить' : 'Добавить';
      els.deleteConsumerModal.style.display = consumer ? '' : 'none';
      openModal(els.consumerModal);
      setTimeout(() => els.consumerName.focus(), 0);
    }

    function closeConsumerModal() {
      closeModal(els.consumerModal);
      state.editingConsumerId = null;
    }

    function saveConsumer() {
      if (isConfigLocked()) return;
      const name = els.consumerName.value.trim();
      if (!name) {
        setStatus('Укажите наименование потребителя');
        els.consumerName.focus();
        return;
      }
      const existing = state.editingConsumerId ? findConsumer(state.editingConsumerId) : null;
      const consumer = normalizeConsumer({
        id: existing?.id,
        section: els.consumerSection.value,
        name,
        power: els.consumerPower.value
      });
      if (existing) {
        Object.assign(existing, consumer);
        setStatus('Потребитель сохранён');
      } else {
        state.project.consumers.push(consumer);
        setStatus('Потребитель добавлен');
      }
      closeConsumerModal();
      recordHistory();
      render();
    }

    function deleteConsumer(id) {
      if (isConfigLocked()) return;
      const consumer = findConsumer(id);
      if (!consumer) return;
      state.project.consumers = state.project.consumers.filter(item => item.id !== id);
      state.project.rails.forEach(rail => {
        rail.devices.forEach(device => {
          device.consumerIds = normalizeDeviceConsumerIds(device.consumerIds).filter(consumerId => consumerId !== id);
        });
      });
      state.editingConsumerId = null;
      hideContextMenu();
      setStatus('Потребитель удалён');
      recordHistory();
      render();
    }

    function copyConsumer(id) {
      if (isConfigLocked()) return;
      const sourceIndex = state.project.consumers.findIndex(consumer => consumer.id === id);
      if (sourceIndex < 0) return;
      const clone = {
        ...state.project.consumers[sourceIndex],
        id: uid()
      };
      state.project.consumers.splice(sourceIndex + 1, 0, clone);
      hideContextMenu();
      setStatus('Потребитель скопирован');
      recordHistory();
      render();
    }

    function moveConsumer(id, section, beforeId = null) {
      const previousOrder = state.project.consumers.map(consumer => consumer.id).join(',');
      const from = state.project.consumers.findIndex(consumer => consumer.id === id);
      if (from < 0) return false;
      const [consumer] = state.project.consumers.splice(from, 1);
      const previousSection = consumer.section;
      consumer.section = section;

      let to = beforeId
        ? state.project.consumers.findIndex(item => item.id === beforeId)
        : -1;
      if (to < 0) {
        const lastInSection = state.project.consumers.reduce(
          (last, item, index) => item.section === section ? index : last,
          -1
        );
        to = lastInSection + 1;
        if (lastInSection < 0) to = state.project.consumers.length;
      }
      state.project.consumers.splice(to, 0, consumer);
      return previousSection !== section
        || previousOrder !== state.project.consumers.map(item => item.id).join(',');
    }

    function moveConsumerGroup(section, beforeSection = null) {
      const order = consumerSections();
      const from = order.indexOf(section);
      if (from < 0) return false;
      order.splice(from, 1);
      let to = beforeSection ? order.indexOf(beforeSection) : -1;
      if (to < 0) to = order.length;
      order.splice(to, 0, section);
      if (order.every((name, index) => name === consumerSections()[index])) return false;

      const consumersBySection = new Map();
      for (const consumer of state.project.consumers) {
        if (!consumersBySection.has(consumer.section)) consumersBySection.set(consumer.section, []);
        consumersBySection.get(consumer.section).push(consumer);
      }
      state.project.consumers = order.flatMap(name => consumersBySection.get(name) || []);
      return true;
    }

    function clearConsumerDropIndicators() {
      els.rails.querySelectorAll(
        '.consumer-section.drop-target, .consumer-section.drop-before, .consumer-section.drop-after, ' +
        '.consumer-card.drop-before, .consumer-card.drop-after, .consumer-list.drop-inside, ' +
        '.device.consumer-drop-target'
      ).forEach(element => {
        element.classList.remove('drop-target', 'drop-before', 'drop-after', 'drop-inside', 'consumer-drop-target');
      });
    }

    function openDeleteConfirm(id, type = 'device') {
      if (isConfigLocked()) return;
      const found = type === 'consumer'
        ? findConsumer(id)
        : type === 'rail'
          ? state.project.rails.find(rail => rail.id === id)
          : findDevice(id);
      if (!found) return;
      state.pendingDeleteId = id;
      state.pendingDeleteType = type;
      const name = type === 'consumer' ? found.name : type === 'rail' ? found.name : found.device.title;
      els.deleteConfirmText.textContent = type === 'consumer'
        ? `Удалить потребителя "${name || 'Без имени'}"?`
        : type === 'rail'
          ? `Удалить ряд "${name || 'Без имени'}" вместе со всем оборудованием в нём?`
          : `Удалить оборудование "${name || 'Без имени'}"?`;
      openModal(els.deleteConfirmModal);
    }

    function closeDeleteConfirm() {
      closeModal(els.deleteConfirmModal);
      state.pendingDeleteId = null;
      state.pendingDeleteType = null;
    }

    function confirmDeletePending() {
      const id = state.pendingDeleteId;
      const type = state.pendingDeleteType;
      closeDeleteConfirm();
      if (!id) return;
      if (type === 'consumer') {
        deleteConsumer(id);
      } else if (type === 'rail') {
        deleteRail(id);
      } else {
        deleteDevice(id);
      }
    }

    function saveRailName() {
      if (isConfigLocked()) return;
      if (!state.editingRailId) return;
      const rail = state.project.rails.find(item => item.id === state.editingRailId);
      if (!rail) return;
      const nextSlots = clamp(parseInt(els.railSlotsInput.value, 10) || rail.slots, 4, MISTRAL_SLOTS_PER_ROW);
      const requiredSlots = rail.devices.reduce((sum, device) => sum + clamp(parseInt(device.width, 10) || 1, 1, nextSlots), 0);
      if (requiredSlots > nextSlots) {
        setStatus(`Недостаточно места: для текущего оборудования нужно ${requiredSlots} сл.`);
        els.railSlotsInput.focus();
        return;
      }
      rail.name = normalizeRailName(els.railNameInput.value, state.project.rails.indexOf(rail));
      rail.slots = nextSlots;
      rail.devices = normalizeRailDevices(rail.devices, nextSlots, true);
      closeRailModal();
      setStatus('Параметры ряда сохранены.');
      recordHistory();
      render();
    }

    function deleteRail(id = state.editingRailId) {
      if (isConfigLocked()) return;
      if (!id) return;
      if (state.project.rails.length <= 1) {
        setStatus('Нельзя удалить последний ряд');
        return;
      }
      const index = state.project.rails.findIndex(item => item.id === id);
      if (index < 0) return;
      state.project.rails.splice(index, 1);
      closeRailModal();
      setStatus('Ряд удалён');
      recordHistory();
      render();
    }

    function formatModules(count) {
      const value = Math.abs(parseInt(count, 10) || 0);
      const lastTwo = value % 100;
      const last = value % 10;
      if (lastTwo >= 11 && lastTwo <= 14) return `${count} модулей`;
      if (last === 1) return `${count} модуль`;
      if (last >= 2 && last <= 4) return `${count} модуля`;
      return `${count} модулей`;
    }

    function formatDevicePhases(phases) {
      const normalized = normalizeDevicePhases(phases);
      return normalized.length ? normalized.join(', ') : '';
    }

    function updatePlacementInfo() {
      const rail = state.project.rails.find(item => item.id === els.targetRail.value) || state.project.rails[0];
      els.deviceWidth.max = String(rail.slots);
      const baseStart = state.pendingPlacement?.railId === rail.id ? state.pendingPlacement.start : 0;
      const width = clamp(parseInt(els.deviceWidth.value, 10) || 1, 1, rail.slots);
      const start = clamp(baseStart, 0, rail.slots - width);
      const index = railIndex(rail.id) + 1;
      els.placementInfo.textContent = `Ряд ${index}, слот ${start + 1}, ширина ${formatModules(width)}`;
    }

    function validateDeviceForm() {
      if (!els.deviceTitle.value.trim()) {
        setStatus('Укажите наименование оборудования.');
        els.deviceTitle.focus();
        return false;
      }
      const rawNumber = els.deviceNumber.value.trim();
      if (!rawNumber) return true;
      const number = Number(rawNumber);
      if (!Number.isSafeInteger(number) || number < 1) {
        setStatus('Укажите положительный целый номер оборудования.');
        els.deviceNumber.focus();
        return false;
      }
      const duplicate = state.project.rails.some(rail => rail.devices.some(device => (
        device.id !== state.editingId && device.number === number
      )));
      if (duplicate) {
        setStatus(`Номер ${number} уже используется другим оборудованием.`);
        els.deviceNumber.focus();
        els.deviceNumber.select();
        return false;
      }
      return true;
    }

    function readFormDevice(existing = {}) {
      const rail = state.project.rails.find(item => item.id === els.targetRail.value) || state.project.rails[0];
      const width = clamp(parseInt(els.deviceWidth.value, 10) || 1, 1, rail.slots);
      return {
        ...existing,
        id: existing.id || uid(),
        number: els.deviceNumber.value.trim() ? Number(els.deviceNumber.value) : null,
        title: els.deviceTitle.value.trim(),
        subtitle: els.deviceSubtitle.value || '',
        icon: normalizeIconName(state.selectedIcon),
        color: normalizeDeviceColor(els.deviceColor.value),
        phases: readDevicePhases(),
        consumerIds: readDeviceConsumerIds(),
        width
      };
    }

    function addDevice() {
      if (isConfigLocked()) return;
      if (!validateDeviceForm()) return;
      const rail = state.project.rails.find(item => item.id === els.targetRail.value) || state.project.rails[0];
      if (!rail) return;
      const device = readFormDevice();
      const preferredStart = state.pendingPlacement?.railId === rail.id ? state.pendingPlacement.start : firstFreeStart(rail, device.width);
      const nextStart = findNearestFreeStart(rail, device.width, preferredStart);
      if (nextStart === null) {
        setStatus('Для нового оборудования нет свободного места на этой рейке.');
        return;
      }
      device.start = nextStart;
      rail.devices.push(device);
      unlinkConsumersFromOtherDevices(device.consumerIds, device.id);
      state.editingId = device.id;
      setStatus('Оборудование добавлено. Перетаскивайте его по рейке или тяните правый край.');
      closeDeviceModal(false);
      recordHistory();
      render();
    }

    function applyDevice() {
      if (isConfigLocked()) return;
      if (!validateDeviceForm()) return;
      if (!state.editingId) return;
      const found = findDevice(state.editingId);
      if (!found) return;
      const targetRail = state.project.rails.find(item => item.id === els.targetRail.value) || found.rail;
      const updated = readFormDevice(found.device);
      const preferredStart = state.pendingPlacement?.railId === targetRail.id ? state.pendingPlacement.start : found.device.start;
      const nextStart = findNearestFreeStart(targetRail, updated.width, preferredStart, updated.id);
      if (nextStart === null) {
        setStatus('Для обновлённого оборудования нет свободного места на выбранной рейке.');
        return;
      }
      updated.start = nextStart;
      unlinkConsumersFromOtherDevices(updated.consumerIds, updated.id);
      found.rail.devices = found.rail.devices.filter(item => item.id !== found.device.id);
      targetRail.devices.push(updated);
      setStatus('Изменения оборудования сохранены.');
      closeDeviceModal(false);
      recordHistory();
      render();
    }

    function editDevice(id) {
      const found = findDevice(id);
      if (!found) return;
      hideContextMenu();
      openDeviceModal({ railId: found.rail.id, start: found.device.start, deviceId: id });
    }

    function copyDevice(id) {
      if (isConfigLocked()) return;
      const found = findDevice(id);
      if (!found) return;
      const source = found.device;
      const clone = { ...source, id: uid(), number: null, consumerIds: [] };
      const sameRailStart = source.start + source.width;
      const sameRailMaxStart = found.rail.slots - clone.width;
      let placed = false;

      for (let start = sameRailStart; start <= sameRailMaxStart; start++) {
        if (isSlotFree(found.rail, start, clone.width)) {
          clone.start = start;
          found.rail.devices.push(clone);
          placed = true;
          break;
        }
      }

      if (!placed) {
        const railIndex = state.project.rails.findIndex(item => item.id === found.rail.id);
        const nextRail = state.project.rails[railIndex + 1];
        if (nextRail) {
          const nextStart = firstFreeStart(nextRail, clone.width);
          if (nextStart !== null && isSlotFree(nextRail, nextStart, clone.width)) {
            clone.start = nextStart;
            nextRail.devices.push(clone);
            placed = true;
          }
        }
      }

      hideContextMenu();
      if (!placed) {
        setStatus('Нет места для копии оборудования справа или в следующем ряду.');
        return;
      }
      state.editingId = null;
      setStatus('Оборудование скопировано.');
      recordHistory();
      render();
    }

    function deleteDevice(id) {
      if (isConfigLocked()) return;
      const found = findDevice(id);
      if (!found) return;
      found.rail.devices = found.rail.devices.filter(item => item.id !== id);
      if (state.editingId === id) state.editingId = null;
      hideContextMenu();
      setStatus('Оборудование удалено.');
      recordHistory();
      render();
    }

    function saveDraft() {
      if (storage.write(STORAGE_KEY, JSON.stringify(state.project))) setStatus('Черновик сохранён.');
    }

    function createPortableConfig() {
      const project = normalizeProject(state.project);
      return {
        schemaVersion: DinFormat.VERSION,
        rails: project.rails.map(({ devices, ...rail }) => ({
          ...rail,
          devices: devices.map(({ icon, ...device }) => ({
            ...device,
            icon: portableIconName(icon)
          }))
        })),
        terminals: {
          top: project.terminals.top.map(item => ({ ...item })),
          bottom: project.terminals.bottom.map(item => ({ ...item }))
        },
        consumers: project.consumers.map(consumer => ({ ...consumer })),
        wires: project.wires.map(wire => ({
          ...wire,
          from: { ...wire.from },
          to: { ...wire.to },
          bends: normalizeWireBends(wire.bends).map(bend => ({ ...bend }))
        })),
        notes: project.notes
      };
    }

    function serializePortableConfig() {
      return JSON.stringify(createPortableConfig(), null, 2);
    }

    function serializePhasePlanningText() {
      const project = normalizeProject(state.project);
      const consumerNumbers = new Map(project.consumers.map((consumer, index) => [consumer.id, index + 1]));
      const equipmentNumbers = new Map();
      const terminalNumbers = new Map();
      const lines = [
        'ДАННЫЕ ЩИТА ДЛЯ РАСПРЕДЕЛЕНИЯ ПО ФАЗАМ',
        '',
        `Рядов: ${project.rails.length}`,
        `Всего модулей: ${project.rails.reduce((sum, rail) => sum + rail.slots, 0)}`,
        `Потребителей: ${project.consumers.length}`,
        '',
        'ОБОРУДОВАНИЕ И ПРИВЯЗАННЫЕ ПОТРЕБИТЕЛИ'
      ];

      for (const [railIndex, rail] of project.rails.entries()) {
        lines.push('', `${rail.name || `Ряд ${railIndex + 1}`}:`);
        if (!rail.devices.length) {
          lines.push('  Оборудование отсутствует');
          continue;
        }
        for (const device of [...rail.devices].sort((a, b) => a.start - b.start)) {
          if (device.number) equipmentNumbers.set(device.id, device.number);
          const firstSlot = device.start + 1;
          const lastSlot = device.start + device.width;
          const slotText = firstSlot === lastSlot ? `${firstSlot}` : `${firstSlot}–${lastSlot}`;
          const phases = normalizeDevicePhases(device.phases).join(', ') || 'не назначены';
          const linkedConsumers = consumersForDevice(device);
          const totalPower = linkedConsumers.reduce((sum, consumer) => sum + consumer.power, 0);
          lines.push(
            `  ${device.number ? `[E${device.number}] ` : ''}${device.title || 'Без имени'}`,
            `    Слоты: ${slotText}; ширина: ${formatModules(device.width)}; текущие фазы: ${phases}`
          );
          if ((device.subtitle || '').trim()) {
            lines.push(`    Описание: ${String(device.subtitle).trim().replace(/\r?\n/g, ' / ')}`);
          }
          lines.push(`    Суммарная мощность потребителей: ${totalPower ? formatPower(totalPower) : 'не указана'}`);
          if (linkedConsumers.length) {
            for (const consumer of linkedConsumers) {
              const power = consumer.power ? formatPower(consumer.power) : 'мощность не указана';
              lines.push(`    - [C${consumerNumbers.get(consumer.id)}] ${consumer.section} / ${consumer.name} — ${power}`);
            }
          } else {
            lines.push('    - Потребители не привязаны');
          }
        }
      }

      let terminalNumber = 0;
      const terminalDetails = [];
      for (const row of TERMINAL_ROWS) {
        const rowName = row === 'top' ? 'верхний ряд' : 'нижний ряд';
        for (const terminal of [...(project.terminals?.[row] || [])].sort((a, b) => a.start - b.start)) {
          terminalNumber += 1;
          terminalNumbers.set(terminal.id, terminalNumber);
          const firstSlot = terminal.start + 1;
          const lastSlot = terminal.start + terminal.width;
          const slotText = firstSlot === lastSlot ? `${firstSlot}` : `${firstSlot}–${lastSlot}`;
          terminalDetails.push(`  [T${terminalNumber}] Клеммник ${normalizeTerminalType(terminal.type)} — ${rowName}, слоты ${slotText}, ширина ${formatModules(terminal.width)}`);
        }
      }
      if (terminalDetails.length) {
        lines.push('', 'КЛЕММНИКИ', ...terminalDetails);
      }

      const endpointLabel = id => {
        const foundDevice = project.rails.flatMap((rail, railIndex) => (
          rail.devices.map(device => ({ rail, railIndex, device }))
        )).find(item => item.device.id === id);
        if (foundDevice) {
          const number = equipmentNumbers.get(id);
          return `${number ? `[E${number}] ` : ''}${foundDevice.device.title || 'Без имени'} (${foundDevice.rail.name || `Ряд ${foundDevice.railIndex + 1}`})`;
        }
        for (const row of TERMINAL_ROWS) {
          const terminal = project.terminals?.[row]?.find(item => item.id === id);
          if (!terminal) continue;
          const number = terminalNumbers.get(id);
          const rowName = row === 'top' ? 'верхний ряд' : 'нижний ряд';
          return `[T${number}] Клеммник ${normalizeTerminalType(terminal.type)} (${rowName})`;
        }
        return 'Неизвестная точка подключения';
      };

      lines.push('', 'СВЯЗИ ПО ПРОВОДАМ');
      if (project.wires.length) {
        for (const [index, wire] of project.wires.entries()) {
          const color = normalizeWireColor(wire.color);
          lines.push(`  [W${index + 1}] ${endpointLabel(wire.fromDeviceId)} -> ${endpointLabel(wire.toDeviceId)}; провод: ${color}`);
        }
      } else {
        lines.push('  Нет');
      }

      const unlinkedConsumers = project.consumers.filter(consumer => !findDeviceByConsumer(consumer.id));
      lines.push('', 'НЕПРИВЯЗАННЫЕ ПОТРЕБИТЕЛИ');
      if (unlinkedConsumers.length) {
        for (const consumer of unlinkedConsumers) {
          const power = consumer.power ? formatPower(consumer.power) : 'мощность не указана';
          lines.push(`  - [C${consumerNumbers.get(consumer.id)}] ${consumer.section} / ${consumer.name} — ${power}`);
        }
      } else {
        lines.push('  Нет');
      }

      if ((project.notes || '').trim()) {
        lines.push('', 'ЗАМЕТКИ И ОГРАНИЧЕНИЯ', String(project.notes).trim());
      }

      return lines.join('\n');
    }

    function highlightJson(source) {
      return escapeHtml(source).replace(
        /(&quot;(?:\\.|[^&])*?&quot;)(\s*:)?|\b(true|false|null)\b|-?\b\d+(?:\.\d+)?(?:e[+-]?\d+)?\b|([{}\[\],:])/gi,
        (match, stringToken, colon, literal, punctuation) => {
          if (stringToken) {
            return colon
              ? `<span class="syntax-key">${stringToken}</span><span class="syntax-punctuation">${colon}</span>`
              : `<span class="syntax-string">${stringToken}</span>`;
          }
          if (literal) return `<span class="syntax-literal">${literal}</span>`;
          if (punctuation) return `<span class="syntax-punctuation">${punctuation}</span>`;
          return `<span class="syntax-number">${match}</span>`;
        }
      );
    }

    function openExportModal() {
      hideContextMenu();
      hideDeviceTooltip();
      updateExportConfig();
      openModal(els.exportModal);
      requestAnimationFrame(() => {
        els.exportPreview.focus();
      });
    }

    function updateExportConfig() {
      const isPhaseText = state.exportFormat === 'phases';
      const output = isPhaseText ? serializePhasePlanningText() : serializePortableConfig();
      els.exportOutput.value = output;
      els.exportPreview.innerHTML = isPhaseText ? escapeHtml(output) : highlightJson(output);
      els.exportFormatButtons.forEach(button => {
        const active = button.dataset.exportFormat === state.exportFormat;
        button.classList.toggle('active', active);
        button.setAttribute('aria-pressed', String(active));
      });
      if (state.exportDownloadUrl) URL.revokeObjectURL(state.exportDownloadUrl);
      const mimeType = isPhaseText ? 'text/plain;charset=utf-8' : 'application/json;charset=utf-8';
      state.exportDownloadUrl = URL.createObjectURL(new Blob([output], { type: mimeType }));
      els.downloadExport.href = state.exportDownloadUrl;
      const date = new Date().toISOString().slice(0, 10);
      els.downloadExport.download = isPhaseText ? `phase-planning-data-${date}.txt` : `din-panel-config-${date}.json`;
      if (els.exportModal.classList.contains('open')) {
        requestAnimationFrame(() => els.exportPreview.focus());
      }
    }

    function closeExportModal() {
      closeModal(els.exportModal);
    }

    function copyComputedStyles(source, clone) {
      const sourceNodes = [source, ...source.querySelectorAll('*')];
      const cloneNodes = [clone, ...clone.querySelectorAll('*')];
      sourceNodes.forEach((sourceNode, index) => {
        const cloneNode = cloneNodes[index];
        if (!cloneNode?.style) return;
        const computed = getComputedStyle(sourceNode);
        for (let styleIndex = 0; styleIndex < computed.length; styleIndex++) {
          const property = computed[styleIndex];
          cloneNode.style.setProperty(property, computed.getPropertyValue(property), computed.getPropertyPriority(property));
        }
      });
    }

    function prepareBoardScreenshotClone(board) {
      const clone = board.cloneNode(true);
      copyComputedStyles(board, clone);

      const sourceDevices = Array.from(board.querySelectorAll('.device'));
      const cloneDevices = Array.from(clone.querySelectorAll('.device'));
      cloneDevices.forEach((cloneDevice, index) => {
        const sourceIcon = sourceDevices[index]?.querySelector(':scope > .mdi');
        const cloneIcon = cloneDevice.querySelector(':scope > .mdi');
        const rasterIcon = cloneDevice.querySelector(':scope > .print-device-icon');
        if (sourceIcon && rasterIcon) {
          const computed = getComputedStyle(sourceIcon);
          rasterIcon.style.cssText = '';
          for (let styleIndex = 0; styleIndex < computed.length; styleIndex++) {
            const property = computed[styleIndex];
            rasterIcon.style.setProperty(property, computed.getPropertyValue(property), computed.getPropertyPriority(property));
          }
          rasterIcon.style.setProperty('display', 'inline-flex', 'important');
          rasterIcon.style.objectFit = 'contain';
        }
        cloneIcon?.remove();
        cloneDevice.style.outline = 'none';
      });

      clone.querySelectorAll('.terminal-block').forEach(terminal => {
        terminal.style.outline = 'none';
      });
      clone.querySelectorAll([
        '.board-add-floating',
        '.resize-handle',
        '.slot-hover',
        '.wire-hit-path',
        '.wire-handle-hit',
        '.wire-handle',
        '.wire-bend-hit',
        '.wire-bend-handle',
        '.wire-bend-add-hit',
        '.wire-bend-add',
        '.wire-bend-add-mark'
      ].join(',')).forEach(element => element.remove());
      return clone;
    }

    async function boardScreenshotBlob(board) {
      const rect = board.getBoundingClientRect();
      const width = Math.ceil(rect.width);
      const height = Math.ceil(rect.height);
      const sidePadding = 32;
      const topPadding = 20;
      const bottomPadding = 32;
      const outputWidth = width + sidePadding * 2;
      const outputHeight = height + topPadding + bottomPadding;
      const clone = prepareBoardScreenshotClone(board);

      const svgNamespace = 'http://www.w3.org/2000/svg';
      const xhtmlNamespace = 'http://www.w3.org/1999/xhtml';
      const svg = document.createElementNS(svgNamespace, 'svg');
      svg.setAttribute('xmlns', svgNamespace);
      svg.setAttribute('width', outputWidth);
      svg.setAttribute('height', outputHeight);
      svg.setAttribute('viewBox', `0 0 ${outputWidth} ${outputHeight}`);
      const foreignObject = document.createElementNS(svgNamespace, 'foreignObject');
      foreignObject.setAttribute('width', '100%');
      foreignObject.setAttribute('height', '100%');
      const wrapper = document.createElementNS(xhtmlNamespace, 'div');
      wrapper.style.width = `${outputWidth}px`;
      wrapper.style.height = `${outputHeight}px`;
      wrapper.style.boxSizing = 'border-box';
      wrapper.style.padding = `${topPadding}px ${sidePadding}px ${bottomPadding}px`;
      wrapper.style.overflow = 'hidden';
      wrapper.style.background = getComputedStyle(document.body).background;
      wrapper.append(clone);
      foreignObject.append(wrapper);
      svg.append(foreignObject);

      const svgBlob = new Blob([new XMLSerializer().serializeToString(svg)], { type: 'image/svg+xml;charset=utf-8' });
      const svgUrl = URL.createObjectURL(svgBlob);
      try {
        const image = new Image();
        image.decoding = 'async';
        image.src = svgUrl;
        await new Promise((resolve, reject) => {
          image.onload = resolve;
          image.onerror = () => reject(new Error('Не удалось отрисовать щит.'));
        });
        const maxCanvasSide = 8192;
        const scale = Math.min(2, window.devicePixelRatio || 1, maxCanvasSide / outputWidth, maxCanvasSide / outputHeight);
        const canvas = document.createElement('canvas');
        canvas.width = Math.max(1, Math.round(outputWidth * scale));
        canvas.height = Math.max(1, Math.round(outputHeight * scale));
        const context = canvas.getContext('2d');
        context.scale(scale, scale);
        context.drawImage(image, 0, 0, outputWidth, outputHeight);
        return await new Promise((resolve, reject) => {
          canvas.toBlob(blob => blob ? resolve(blob) : reject(new Error('Не удалось создать PNG.')), 'image/png');
        });
      } finally {
        URL.revokeObjectURL(svgUrl);
      }
    }

    async function saveBoardScreenshot() {
      const board = els.rails.querySelector('.board');
      if (!board || els.saveBoardScreenshot.disabled) return;
      hideContextMenu();
      hideDeviceTooltip();
      els.saveBoardScreenshot.disabled = true;
      const selectedWireId = state.selectedWireId;
      const hoveredWireId = state.hoveredWireId;
      const fileName = `din-panel-${new Date().toISOString().slice(0, 10)}.png`;
      try {
        if (document.fonts?.ready) await document.fonts.ready;
        preparePrintDeviceIcons();
        state.selectedWireId = null;
        state.hoveredWireId = null;
        updateWireLayer();
        await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
        const blob = await boardScreenshotBlob(board);
        if (state.boardScreenshotDownloadUrl) URL.revokeObjectURL(state.boardScreenshotDownloadUrl);
        state.boardScreenshotDownloadUrl = URL.createObjectURL(blob);
        els.boardScreenshotFileName.value = fileName;
        els.downloadBoardScreenshot.href = state.boardScreenshotDownloadUrl;
        els.downloadBoardScreenshot.download = fileName;
        openModal(els.boardScreenshotModal);
        requestAnimationFrame(() => els.boardScreenshotFileName.focus());
        setStatus('Скриншот щита готов к сохранению.');
      } catch (error) {
        console.error(error);
        setStatus('Не удалось сохранить скриншот щита.');
      } finally {
        state.selectedWireId = selectedWireId;
        state.hoveredWireId = hoveredWireId;
        updateWireLayer();
        els.saveBoardScreenshot.disabled = false;
      }
    }

    function normalizedBoardScreenshotFileName() {
      const value = String(els.boardScreenshotFileName.value || '').trim();
      const safeName = value.replace(/[\\/:*?"<>|]+/g, '-');
      return safeName.toLowerCase().endsWith('.png') ? safeName : `${safeName || 'din-panel'}.png`;
    }

    function closeBoardScreenshotModal() {
      closeModal(els.boardScreenshotModal);
      if (state.boardScreenshotDownloadUrl) {
        URL.revokeObjectURL(state.boardScreenshotDownloadUrl);
        state.boardScreenshotDownloadUrl = null;
      }
      els.downloadBoardScreenshot.href = '#';
    }

    function downloadPreparedBoardScreenshot(event) {
      if (!state.boardScreenshotDownloadUrl) {
        event.preventDefault();
        return;
      }
      const fileName = normalizedBoardScreenshotFileName();
      els.downloadBoardScreenshot.download = fileName;
      setStatus('Скачивание скриншота запущено.');
      setTimeout(closeBoardScreenshotModal, 1200);
    }

    async function copyExportConfig() {
      els.exportOutput.select();
      try {
        await navigator.clipboard.writeText(els.exportOutput.value);
        setStatus(state.exportFormat === 'phases' ? 'Перечень скопирован.' : 'Конфигурация скопирована.');
      } catch {
        document.execCommand('copy');
        setStatus(state.exportFormat === 'phases' ? 'Перечень выделен для копирования.' : 'Конфигурация выделена для копирования.');
      }
    }

    function parseImportConfig(text) {
      return normalizeProject(DinFormat.prepareImport(text));
    }

    function openImportModal() {
      if (isConfigLocked()) {
        setStatus('Импорт недоступен: изменения заблокированы.');
        return;
      }
      hideContextMenu();
      hideDeviceTooltip();
      els.importInfo.textContent = '';
      els.importInput.value = '';
      els.importFile.value = '';
      openModal(els.importModal);
      requestAnimationFrame(() => els.importInput.focus());
    }

    function closeImportModal() {
      closeModal(els.importModal);
    }

    function selectImportFile() {
      els.importFile.value = '';
      els.importFile.click();
    }

    async function loadImportFile() {
      const file = els.importFile.files?.[0];
      if (!file) return;
      try {
        if (file.size > DinFormat.MAX_TEXT_SIZE) throw new Error('Размер файла не должен превышать 5 МБ.');
        const source = await file.text();
        els.importInput.value = source;
        parseImportConfig(source);
        els.importInfo.textContent = `Файл «${file.name}» загружен и готов к импорту`;
      } catch (error) {
        els.importInfo.textContent = `Ошибка файла: ${error.message || 'не удалось прочитать JSON'}`;
      }
    }

    function applyImportConfig() {
      if (isConfigLocked()) return;
      const source = els.importInput.value.trim();
      if (!source) {
        els.importInfo.textContent = 'Вставьте конфигурацию перед импортом';
        return;
      }
      try {
        const imported = parseImportConfig(source);
        state.project = imported;
        clearTransientState();
        state.editingId = null;
        state.editingRailId = null;
        state.pendingPlacement = null;
        closeImportModal();
        setStatus('Конфигурация импортирована.');
        recordHistory();
        render();
      } catch (error) {
        els.importInfo.textContent = `Ошибка импорта: ${error.message || 'проверьте формат'}`;
      }
    }

    function loadDraft() {
      if (isConfigLocked()) return;
      const saved = storage.read(STORAGE_KEY) || storage.read(STORAGE_KEY + '-autosave');
      if (!saved) {
        setStatus('Сохранённый черновик не найден.');
        return;
      }
      state.project = parseImportConfig(saved);
      state.editingId = null;
      setStatus('Черновик загружен.');
      render();
    }

    function openNotesModal() {
      const locked = state.configLocked;
      els.projectNotes.value = state.project.notes || '';
      els.projectNotes.readOnly = locked;
      els.saveNotes.disabled = locked;
      openModal(els.notesModal);
      if (!locked) setTimeout(() => els.projectNotes.focus(), 0);
    }

    function closeNotesModal() {
      closeModal(els.notesModal);
    }

    function closeNotesUnsavedModal() {
      closeModal(els.notesUnsavedModal);
      openModal(els.notesModal);
      setTimeout(() => els.projectNotes.focus(), 0);
    }

    function requestCloseNotesModal() {
      const hasUnsavedChanges = els.projectNotes.value !== (state.project.notes || '');
      if (hasUnsavedChanges && !state.configLocked) {
        closeNotesModal();
        openModal(els.notesUnsavedModal);
        return;
      }
      closeNotesModal();
    }

    function discardProjectNotes() {
      closeModal(els.notesUnsavedModal);
    }

    function confirmSaveProjectNotes() {
      closeModal(els.notesUnsavedModal);
      saveProjectNotes();
    }

    function saveProjectNotes() {
      if (isConfigLocked()) return;
      state.project.notes = els.projectNotes.value;
      closeNotesModal();
      setStatus('Заметки сохранены.');
      recordHistory();
      render();
    }

    function newProject() {
      if (isConfigLocked()) return;
      hideContextMenu();
      hideDeviceTooltip();
      openModal(els.clearConfirmModal);
    }

    function closeClearConfirm() {
      closeModal(els.clearConfirmModal);
    }

    function confirmClearProject() {
      if (isConfigLocked()) return;
      closeClearConfirm();
      state.project = createProject();
      state.editingId = null;
      state.editingRailId = null;
      state.pendingPlacement = null;
      state.phaseFilter = null;
      state.pendingWireDeviceId = null;
      state.selectedWireId = null;
      setStatus('Создан новый чистый проект.');
      recordHistory();
      render();
    }

    function toggleConfigLock() {
      if (activePointerCancel) activePointerCancel();
      els.lockToggle.classList.remove('animating');
      void els.lockToggle.offsetWidth;
      els.lockToggle.classList.add('animating');
      state.configLocked = !state.configLocked;
      persistLockState();
      hideContextMenu();
      hideDeviceTooltip();
      if (state.configLocked) {
        closeDeviceModal();
        closeRailModal();
        closeConsumerModal();
        closeDeleteConfirm();
        closeClearConfirm();
        closeImportModal();
        clearEditingSelection();
        if (liveDrag && cancelLiveDrag) cancelLiveDrag();
        setStatus('Изменения заблокированы.');
      } else {
        setStatus('Изменения разблокированы.');
      }
      syncLockToggle();
      syncWireControls();
      syncWirePendingDevice();
      renderLabels();
      window.setTimeout(() => els.lockToggle.classList.remove('animating'), 240);
    }

    function setStatus(message) {
      if (!message) return;
      const text = String(message).trim().replace(/[.。]+$/u, '');
      window.clearTimeout(state.toastTimer);
      els.toast.textContent = text;
      els.toast.classList.add('open');
      state.toastTimer = window.setTimeout(() => {
        els.toast.classList.remove('open');
      }, 2800);
    }

    function hideContextMenu() {
      els.contextMenu.style.display = 'none';
      els.consumerContextMenu.style.display = 'none';
      els.terminalContextMenu.style.display = 'none';
      state.contextId = null;
      state.consumerContextId = null;
      state.terminalContextId = null;
    }

    function showContextMenu(menu, clientX, clientY) {
      const gap = 8;
      menu.style.left = '0px';
      menu.style.top = '0px';
      menu.style.visibility = 'hidden';
      menu.style.display = 'block';
      const rect = menu.getBoundingClientRect();
      const left = Math.min(Math.max(gap, clientX), Math.max(gap, window.innerWidth - rect.width - gap));
      const top = Math.min(Math.max(gap, clientY), Math.max(gap, window.innerHeight - rect.height - gap));
      menu.style.left = `${left}px`;
      menu.style.top = `${top}px`;
      menu.style.visibility = '';
    }

    function hideDeviceTooltip() {
      els.deviceTooltip.style.display = 'none';
      els.deviceTooltip.setAttribute('aria-hidden', 'true');
    }

    function showDeviceTooltip(found, clientX, clientY) {
      const { rail, device } = found;
      const title = `${device.number ? `${escapeHtml(device.number)} · ` : ''}${escapeHtml(device.title || 'Без имени')}`;
      const subtitle = formatMultilineText(device.subtitle || '');
      const railNumber = railIndex(rail.id) + 1;
      const phaseInfo = formatDevicePhases(device.phases);
      const meta = `Ряд ${railNumber}, слот ${device.start + 1}, ширина ${formatModules(device.width)}${phaseInfo ? `, фазы ${phaseInfo}` : ''}`;
      const linkedConsumers = consumersForDevice(device);
      const consumers = linkedConsumers.length
        ? `<div class="tooltip-consumer-section">
            <div class="tooltip-consumers" aria-label="Привязанные потребители">
              ${linkedConsumers.map(consumer => `<span class="device-consumer-pill" title="${escapeAttr(`${consumer.section}: ${consumer.name}`)}"><span class="tooltip-consumer-category">${escapeHtml(consumer.section)}</span>${escapeHtml(consumer.name)}</span>`).join('')}
            </div>
          </div>`
        : '';
      els.deviceTooltip.innerHTML = `<strong>${title}</strong>${subtitle ? `<small>${subtitle}</small>` : ''}${consumers}<span class="tooltip-meta">${escapeHtml(meta)}</span>`;
      els.deviceTooltip.style.display = 'block';
      els.deviceTooltip.setAttribute('aria-hidden', 'false');

      const rect = els.deviceTooltip.getBoundingClientRect();
      const gap = 12;
      const maxLeft = window.innerWidth - rect.width - 8;
      const maxTop = window.innerHeight - rect.height - 8;
      const left = Math.min(Math.max(8, clientX + gap), Math.max(8, maxLeft));
      const top = Math.min(Math.max(8, clientY + gap), Math.max(8, maxTop));
      els.deviceTooltip.style.left = `${left}px`;
      els.deviceTooltip.style.top = `${top}px`;
    }

    function clearEditingSelection() {
      let changed = false;
      if (state.editingId && !els.deviceModal.classList.contains('open')) {
        state.editingId = null;
        changed = true;
      }
      if (state.selectedTerminalId) {
        state.selectedTerminalId = null;
        changed = true;
      }
      if (state.selectedWireId || state.hoveredWireId) {
        state.selectedWireId = null;
        state.hoveredWireId = null;
        state.wireSelectionCycle = { ids: [], index: -1, x: 0, y: 0, time: 0 };
        changed = true;
      }
      if (changed) render();
    }

    function clearPreviewShifts() {
      els.rails.querySelectorAll('.device.preview-shift').forEach(device => {
        device.classList.remove('preview-shift');
        device.style.removeProperty('--preview-start');
        device.style.removeProperty('--preview-edge-left');
        device.style.removeProperty('--preview-edge-right');
      });
    }

    function setHoverRadius(body, rail, start, span) {
      const leftRounded = start === 0 ? '0 0 0 12px' : '0';
      const rightRounded = start + span >= rail.slots ? '0 0 12px 0' : '0';
      const radius = leftRounded !== '0' && rightRounded !== '0'
        ? '0 0 12px 12px'
        : (leftRounded !== '0' ? leftRounded : (rightRounded !== '0' ? rightRounded : '0'));
      body.style.setProperty('--hover-radius', radius);
    }

    function applyPreviewShifts(railId, shifts) {
      clearPreviewShifts();
      const rail = state.project.rails.find(item => item.id === railId);
      if (!rail) return;
      for (const shift of shifts || []) {
        const deviceEl = els.rails.querySelector(`[data-rail="${railId}"] [data-device="${shift.id}"]`);
        if (!deviceEl) continue;
        const found = findDevice(shift.id);
        if (!found) continue;
        const edgeLeft = shift.start === 0 ? 4 : 2;
        const edgeRight = shift.start + found.device.width === rail.slots ? 6 : 2;
        deviceEl.style.setProperty('--preview-start', String(shift.start));
        deviceEl.style.setProperty('--preview-edge-left', `${edgeLeft}px`);
        deviceEl.style.setProperty('--preview-edge-right', `${edgeRight}px`);
        deviceEl.classList.add('preview-shift');
      }
    }

    function isFunctionalMouseTarget(target) {
      return Boolean(target.closest(
        'button, label, input, select, textarea, [data-device], [data-label-device], [data-consumer], [data-consumer-section], [data-rail-body], [data-terminal], [data-terminal-row], [data-terminal-resize], [data-resize], [data-icon], [data-wire], [data-wire-move], [data-wire-end], [data-wire-bend], [data-wire-add-bend], .rail-head, .context-menu, .modal, .modal-backdrop'
      ));
    }

    let dragDevice = null;
    let dragRailId = null;
    let resizingDeviceId = null;
    let liveDrag = null;
    let cancelLiveDrag = null;
    let suppressDeviceClickUntil = 0;
    let suppressConsumerClickUntil = 0;
    let suppressConsumerSectionClickUntil = 0;

    document.addEventListener('pointerdown', event => {
      if (event.button < 0) return;
      if (isFunctionalMouseTarget(event.target)) return;
      event.preventDefault();
    }, true);

    document.addEventListener('click', event => {
      if (isFunctionalMouseTarget(event.target)) return;
      event.preventDefault();
      event.stopPropagation();
      hideContextMenu();
      clearEditingSelection();
    }, true);

    document.addEventListener('auxclick', event => {
      if (isFunctionalMouseTarget(event.target)) return;
      event.preventDefault();
      event.stopPropagation();
    }, true);

    document.addEventListener('contextmenu', event => {
      if (isFunctionalMouseTarget(event.target)) return;
      event.preventDefault();
      event.stopPropagation();
      hideContextMenu();
    }, true);

    document.addEventListener('click', event => {
      const pageTab = event.target.closest('[data-page-tab]');
      if (pageTab) {
        setAppPage(pageTab.dataset.pageTab);
        return;
      }
      const mobileViewTab = event.target.closest('[data-mobile-view-tab]');
      if (mobileViewTab) {
        setMobileView(mobileViewTab.dataset.mobileViewTab);
        return;
      }
      const iconColorTrigger = event.target.closest('#iconSearchPreview');
      if (iconColorTrigger) {
        toggleColorPopover();
        return;
      }
      const iconButton = event.target.closest('[data-icon]');
      if (iconButton) {
        state.selectedIcon = iconButton.dataset.icon;
        if (els.iconSearch) els.iconSearch.value = '';
        lastRenderedIconQuery = '';
        lastRenderedIconListKey = '';
        syncSelectedIconOption();
        syncSelectedIconPreview();
        renderIcons();
        return;
      }
      const colorButton = event.target.closest('[data-color-option]');
      if (colorButton) {
        setDeviceColor(colorButton.dataset.colorOption);
        return;
      }
      if (!event.target.closest('#deviceColorPopover')) {
        closeColorPopover();
      }
      if (!event.target.closest('.context-menu')) hideContextMenu();
      if (!event.target.closest('[data-device], [data-label-device], [data-terminal], [data-terminal-row], [data-terminal-resize], [data-wire], [data-wire-move], [data-wire-end], [data-wire-bend], [data-wire-add-bend], .modal, .context-menu')) {
        clearEditingSelection();
      }
    });

    els.addDevice.addEventListener('click', addDevice);
    els.labelHeight.addEventListener('input', updateLabelHeight);
    els.labelHeight.addEventListener('change', updateLabelHeight);
    els.labelFont.addEventListener('change', updateLabelFont);
    els.labelFontWeight.addEventListener('change', updateLabelFontWeight);
    els.labelIconPlacement.addEventListener('change', updateLabelIconPlacement);
    els.labelCornerStyle.addEventListener('change', updateLabelCornerStyle);
    els.labelSheet.addEventListener('click', activateEquipmentLabel);
    els.labelSheet.addEventListener('keydown', activateEquipmentLabelFromKeyboard);
    els.printLabels.addEventListener('click', printLabelSheet);
    els.applyDevice.addEventListener('click', applyDevice);
    els.deleteDeviceModal.addEventListener('click', () => {
      if (!state.editingId) return;
      const id = state.editingId;
      closeDeviceModal();
      openDeleteConfirm(id);
    });
    els.cancelDeleteConfirm.addEventListener('click', closeDeleteConfirm);
    els.confirmDeleteConfirm.addEventListener('click', confirmDeletePending);
    els.cancelClearConfirm.addEventListener('click', closeClearConfirm);
    els.confirmClearConfirm.addEventListener('click', confirmClearProject);
    els.cancelModal.addEventListener('click', closeDeviceModal);
    els.saveRailName.addEventListener('click', saveRailName);
    els.deleteRailModal.addEventListener('click', () => {
      if (!state.editingRailId) return;
      const id = state.editingRailId;
      closeRailModal();
      openDeleteConfirm(id, 'rail');
    });
    els.cancelRailModal.addEventListener('click', closeRailModal);
    els.saveConsumer.addEventListener('click', saveConsumer);
    els.cancelConsumerModal.addEventListener('click', closeConsumerModal);
    els.deleteConsumerModal.addEventListener('click', () => {
      if (!state.editingConsumerId) return;
      const id = state.editingConsumerId;
      closeConsumerModal();
      openDeleteConfirm(id, 'consumer');
    });
    els.deviceWidth.addEventListener('input', updatePlacementInfo);
    els.targetRail.addEventListener('change', () => {
      const rail = state.project.rails.find(item => item.id === els.targetRail.value);
      if (rail) {
        const width = clamp(parseInt(els.deviceWidth.value, 10) || 1, 1, rail.slots);
        const start = state.editingId ? 0 : firstFreeStart(rail, width);
        state.pendingPlacement = { railId: rail.id, start };
      }
      updatePlacementInfo();
    });
    els.undoProject.addEventListener('click', () => restoreHistory(-1));
    els.redoProject.addEventListener('click', () => restoreHistory(1));
    els.newProject.addEventListener('click', newProject);
    els.openNotes.addEventListener('click', openNotesModal);
    els.saveNotes.addEventListener('click', saveProjectNotes);
    els.cancelNotes.addEventListener('click', closeNotesModal);
    els.discardNotes.addEventListener('click', discardProjectNotes);
    els.returnToNotes.addEventListener('click', closeNotesUnsavedModal);
    els.confirmSaveNotes.addEventListener('click', confirmSaveProjectNotes);
    els.exportConfig.addEventListener('click', openExportModal);
    els.saveBoardScreenshot.addEventListener('click', saveBoardScreenshot);
    els.downloadBoardScreenshot.addEventListener('click', downloadPreparedBoardScreenshot);
    els.closeBoardScreenshot.addEventListener('click', closeBoardScreenshotModal);
    els.boardScreenshotFileName.addEventListener('keydown', event => {
      if (event.key !== 'Enter') return;
      event.preventDefault();
      els.downloadBoardScreenshot.click();
    });
    els.importConfig.addEventListener('click', openImportModal);
    els.wireVisibilityToggle.addEventListener('click', toggleWiresVisibility);
    els.wireModeToggle.addEventListener('click', () => toggleWireMode());
    els.wireColorButtons.forEach(button => {
      button.addEventListener('click', () => setCurrentWireColor(button.dataset.wireColor));
    });
    els.exportFormatButtons.forEach(button => button.addEventListener('click', () => {
      state.exportFormat = button.dataset.exportFormat === 'phases' ? 'phases' : 'json';
      updateExportConfig();
    }));
    els.copyExport.addEventListener('click', copyExportConfig);
    els.closeExport.addEventListener('click', closeExportModal);
    els.selectImportFile.addEventListener('click', selectImportFile);
    els.importFile.addEventListener('change', loadImportFile);
    els.applyImport.addEventListener('click', applyImportConfig);
    els.closeImport.addEventListener('click', closeImportModal);
    els.themeToggle.addEventListener('click', toggleTheme);
    els.lockToggle.addEventListener('click', toggleConfigLock);
    els.topbar.addEventListener('click', event => {
      const phaseFilterButton = event.target.closest('[data-phase-filter]');
      if (!phaseFilterButton) return;
      const phase = phaseFilterButton.dataset.phaseFilter;
      state.phaseFilter = state.phaseFilter === phase ? null : phase;
      syncBoardSelection();
      syncPhaseFilterButtons(true);
    });
    els.iconSearch.addEventListener('input', debounce(renderIcons, 120));
    els.iconGridScroll.addEventListener('scroll', () => {
      syncIconGridChrome();
      positionColorPopover();
    }, { passive: true });
    window.addEventListener('resize', () => {
      syncIconGridChrome();
      positionColorPopover();
      updateWireLayer();
    });
    window.addEventListener('beforeprint', preparePrintLayout);
    window.addEventListener('afterprint', restoreScreenLayout);
    const printMedia = window.matchMedia?.('print');
    printMedia?.addEventListener?.('change', event => {
      if (event.matches) {
        preparePrintLayout();
      } else {
        restoreScreenLayout();
      }
    });
    els.editFromMenu.addEventListener('click', () => editDevice(state.contextId));
    els.copyFromMenu.addEventListener('click', () => copyDevice(state.contextId));
    els.deleteFromMenu.addEventListener('click', () => {
      const id = state.contextId;
      hideContextMenu();
      if (!id) return;
      openDeleteConfirm(id);
    });
    els.editConsumerFromMenu.addEventListener('click', () => {
      const id = state.consumerContextId;
      if (!id) return;
      openConsumerModal(id);
    });
    els.copyConsumerFromMenu.addEventListener('click', () => {
      const id = state.consumerContextId;
      if (!id) return;
      copyConsumer(id);
    });
    els.deleteConsumerFromMenu.addEventListener('click', () => {
      const id = state.consumerContextId;
      hideContextMenu();
      if (!id) return;
      openDeleteConfirm(id, 'consumer');
    });
    els.terminalTypeNFromMenu.addEventListener('click', () => {
      const id = state.terminalContextId || state.selectedTerminalId;
      hideContextMenu();
      if (!id) return;
      setTerminalType(id, 'N');
    });
    els.terminalTypePeFromMenu.addEventListener('click', () => {
      const id = state.terminalContextId || state.selectedTerminalId;
      hideContextMenu();
      if (!id) return;
      setTerminalType(id, 'PE');
    });
    els.deleteTerminalFromMenu.addEventListener('click', () => {
      const id = state.terminalContextId || state.selectedTerminalId;
      hideContextMenu();
      if (!id) return;
      deleteTerminal(id);
    });

    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && activePointerCancel) {
        event.preventDefault();
        activePointerCancel();
        return;
      }
      const key = event.key.toLowerCase();
      const isTextInput = event.target.closest?.('input, textarea, select, [contenteditable="true"]');
      if ((event.metaKey || event.ctrlKey) && !event.altKey && !isTextInput) {
        if (key === 'z' && !event.shiftKey) {
          event.preventDefault();
          restoreHistory(-1);
          return;
        }
        if ((key === 'z' && event.shiftKey) || key === 'y') {
          event.preventDefault();
          restoreHistory(1);
          return;
        }
      }
      if (!isTextInput && (event.key === 'Delete' || event.key === 'Backspace') && state.selectedWireId) {
        event.preventDefault();
        deleteSelectedWire();
        return;
      }
      if (!isTextInput && (event.key === 'Delete' || event.key === 'Backspace') && state.selectedTerminalId) {
        event.preventDefault();
        deleteTerminal();
        return;
      }
      if (event.key === 'Escape' && liveDrag && cancelLiveDrag) {
        hideContextMenu();
        cancelLiveDrag();
        return;
      }
      if (event.key === 'Escape') {
        if (state.pendingWireDeviceId || state.selectedWireId || state.selectedTerminalId) {
          state.pendingWireDeviceId = null;
          state.selectedWireId = null;
          state.selectedTerminalId = null;
          syncWirePendingDevice();
          updateWireLayer();
          render();
        }
        hideContextMenu();
      }
      if (event.key === 'Escape' && els.deleteConfirmModal.classList.contains('open')) {
        closeDeleteConfirm();
        return;
      }
      if (event.key === 'Escape' && els.clearConfirmModal.classList.contains('open')) {
        closeClearConfirm();
        return;
      }
      if (event.key === 'Escape' && els.notesUnsavedModal.classList.contains('open')) {
        closeNotesUnsavedModal();
        return;
      }
      if (event.key === 'Escape' && els.notesModal.classList.contains('open')) {
        requestCloseNotesModal();
        return;
      }
      if (event.key === 'Escape' && els.exportModal.classList.contains('open')) {
        closeExportModal();
        return;
      }
      if (event.key === 'Escape' && els.boardScreenshotModal.classList.contains('open')) {
        closeBoardScreenshotModal();
        return;
      }
      if (event.key === 'Escape' && els.importModal.classList.contains('open')) {
        closeImportModal();
        return;
      }
      if (event.key === 'Escape' && els.railModal.classList.contains('open')) {
        closeRailModal();
        return;
      }
      if (event.key === 'Escape' && els.consumerModal.classList.contains('open')) {
        closeConsumerModal();
        return;
      }
      if (event.key === 'Escape' && els.deviceModal.classList.contains('open')) {
        closeDeviceModal();
      }
    });

    renderColorPalette();
    syncDeviceColorPreview();

    els.rails.addEventListener('contextmenu', event => {
      const consumer = event.target.closest('[data-consumer]');
      const device = event.target.closest('[data-device]');
      const terminal = event.target.closest('[data-terminal]');
      event.preventDefault();
      hideDeviceTooltip();
      if (isConfigLocked(false)) {
        hideContextMenu();
        return;
      }
      if (terminal) {
        hideContextMenu();
        state.terminalContextId = terminal.dataset.terminal;
        state.selectedTerminalId = terminal.dataset.terminal;
        state.editingId = null;
        state.selectedWireId = null;
        state.hoveredWireId = null;
        render();
        showContextMenu(els.terminalContextMenu, event.clientX, event.clientY);
        return;
      }
      if (consumer) {
        hideContextMenu();
        state.consumerContextId = consumer.dataset.consumer;
        showContextMenu(els.consumerContextMenu, event.clientX, event.clientY);
        return;
      }
      if (!device) {
        hideContextMenu();
        return;
      }
      state.contextId = device.dataset.device;
      showContextMenu(els.contextMenu, event.clientX, event.clientY);
    });

    els.rails.addEventListener('click', event => {
      if (Date.now() < suppressDeviceClickUntil) return;
      if (Date.now() < state.suppressWireClickUntil) {
        event.preventDefault();
        event.stopPropagation();
        return;
      }
      const bendClickTarget = event.target.closest('[data-wire-bend]');
      if (bendClickTarget && event.detail >= 2) {
        event.preventDefault();
        event.stopPropagation();
        deleteWireBend(bendClickTarget.dataset.wireBend, bendClickTarget.dataset.wireBendIndex);
        return;
      }
      const addBendTarget = event.target.closest('[data-wire-add-bend]');
      if (addBendTarget) {
        event.preventDefault();
        event.stopPropagation();
        addWireBendAtEvent(addBendTarget.dataset.wireAddBend, event);
        return;
      }
      const wireTarget = event.target.closest('[data-wire], [data-wire-move], [data-wire-end], [data-wire-bend]');
      if (wireTarget) {
        event.preventDefault();
        event.stopPropagation();
        const wireId = wireTarget.dataset.wire || wireTarget.dataset.wireMove || wireTarget.dataset.wireEnd || wireTarget.dataset.wireBend;
        if (event.detail >= 2 && wireTarget.dataset.wireMove && addWireBendAtEvent(wireTarget.dataset.wireMove, event)) return;
        if (wireTarget.dataset.wireEnd || wireTarget.dataset.wireBend) {
          if (wireId) selectWire(wireId);
        } else if (!selectWireAtPoint(event) && wireId) {
          selectWire(wireId);
        }
        return;
      }
      const terminal = event.target.closest('[data-terminal]');
      if (terminal) {
        event.preventDefault();
        event.stopPropagation();
        if (handleWireDeviceClick(terminal.dataset.terminal)) return;
        state.selectedTerminalId = terminal.dataset.terminal;
        state.editingId = null;
        state.selectedWireId = null;
        state.hoveredWireId = null;
        render();
        return;
      }
      const terminalRow = event.target.closest('[data-terminal-row]');
      if (terminalRow) {
        event.preventDefault();
        event.stopPropagation();
        clearEditingSelection();
        addTerminal(terminalRow.dataset.terminalRow, pointToTerminalSlot(event.clientX, terminalRow, 1));
        return;
      }
      if (selectWireAtPoint(event)) {
        event.preventDefault();
        event.stopPropagation();
        return;
      }
      clearEditingSelection();
      const addConsumerButton = event.target.closest('[data-add-consumer]');
      if (addConsumerButton) {
        openConsumerModal();
        return;
      }
      const addRailButton = event.target.closest('[data-add-rail]');
      if (addRailButton) {
        addRail();
        return;
      }
      const sectionToggle = event.target.closest('[data-toggle-consumer-section]');
      if (sectionToggle) {
        if (Date.now() < suppressConsumerSectionClickUntil) return;
        const section = sectionToggle.dataset.toggleConsumerSection;
        const sectionElement = sectionToggle.closest('[data-consumer-section]');
        if (state.collapsedConsumerSections.has(section)) {
          state.collapsedConsumerSections.delete(section);
        } else {
          state.collapsedConsumerSections.add(section);
        }
        const collapsed = state.collapsedConsumerSections.has(section);
        sectionElement?.classList.toggle('collapsed', collapsed);
        sectionToggle.setAttribute('aria-expanded', String(!collapsed));
        persistCollapsedConsumerSections();
        return;
      }
      const consumer = event.target.closest('[data-consumer]');
      if (consumer) {
        if (Date.now() < suppressConsumerClickUntil) return;
        openConsumerModal(consumer.dataset.consumer);
        return;
      }
      const railNameButton = event.target.closest('[data-edit-rail]');
      if (railNameButton) {
        openRailModal(railNameButton.dataset.editRail);
        return;
      }
      const device = event.target.closest('[data-device]');
      if (device) {
        if (event.target.closest('[data-resize]')) return;
        if (handleWireDeviceClick(device.dataset.device)) return;
        editDevice(device.dataset.device);
        return;
      }
      if (event.target.closest('[data-phase-strip], [data-occupied-zone]')) return;
      if (event.target.closest('.rail-head')) return;
      const body = event.target.closest('[data-rail-body]');
      if (!body) return;
      if (isConfigLocked()) return;
      const rail = state.project.rails.find(item => item.id === body.dataset.railBody);
      if (!rail) return;
      const slot = pointToSlot(event.clientX, body, 1);
      if (!isSlotFree(rail, slot, 1)) {
        setStatus('Этот слот занят. Используйте свободный слот или переместите оборудование.');
        return;
      }
      openDeviceModal({ railId: rail.id, start: slot });
    });

    els.rails.addEventListener('dblclick', event => {
      if (Date.now() < state.suppressWireClickUntil) {
        event.preventDefault();
        event.stopPropagation();
        return;
      }
      const bendTarget = event.target.closest('[data-wire-bend]');
      if (bendTarget) {
        event.preventDefault();
        event.stopPropagation();
        deleteWireBend(bendTarget.dataset.wireBend, bendTarget.dataset.wireBendIndex);
        return;
      }
      const target = event.target.closest('[data-wire-move]');
      if (!target) return;
      event.preventDefault();
      event.stopPropagation();
      addWireBendAtEvent(target.dataset.wireMove, event);
    });

    els.rails.addEventListener('mousemove', event => {
      const hoveredWireTarget = event.target.closest('[data-wire-move], [data-wire-end], [data-wire-bend], [data-wire-add-bend]');
      const hoveredWireId = hoveredWireTarget?.dataset.wireMove || hoveredWireTarget?.dataset.wireEnd || hoveredWireTarget?.dataset.wireBend || hoveredWireTarget?.dataset.wireAddBend || null;
      setHoveredWire(hoveredWireId);
      if (state.configLocked) {
        const hoveredOccupiedZone = event.target.closest('[data-occupied-zone]');
        const hoveredPhaseStrip = event.target.closest('[data-phase-strip]');
        const hoveredDevice = event.target.closest('[data-device]');
        if (hoveredDevice) {
          const found = findDevice(hoveredDevice.dataset.device);
          if (found) {
            showDeviceTooltip(found, event.clientX, event.clientY);
          }
        } else if (hoveredPhaseStrip) {
          const found = findDevice(hoveredPhaseStrip.dataset.phaseStrip);
          if (found) {
            showDeviceTooltip(found, event.clientX, event.clientY);
          }
        } else if (hoveredOccupiedZone) {
          const found = findDevice(hoveredOccupiedZone.dataset.occupiedZone);
          if (found) {
            showDeviceTooltip(found, event.clientX, event.clientY);
          }
        } else {
          hideDeviceTooltip();
        }
        els.rails.querySelectorAll('.rail-body.has-hover').forEach(item => item.classList.remove('has-hover'));
        return;
      }
      const hoveredOccupiedZone = event.target.closest('[data-occupied-zone]');
      const hoveredPhaseStrip = event.target.closest('[data-phase-strip]');
      const hoveredDevice = event.target.closest('[data-device]');
      if (hoveredDevice && !liveDrag && !resizingDeviceId) {
        const found = findDevice(hoveredDevice.dataset.device);
        if (found) {
          showDeviceTooltip(found, event.clientX, event.clientY);
        }
      } else if (hoveredPhaseStrip && !liveDrag && !resizingDeviceId) {
        const found = findDevice(hoveredPhaseStrip.dataset.phaseStrip);
        if (found) {
          showDeviceTooltip(found, event.clientX, event.clientY);
        }
      } else if (hoveredOccupiedZone && !liveDrag && !resizingDeviceId) {
        const found = findDevice(hoveredOccupiedZone.dataset.occupiedZone);
        if (found) {
          showDeviceTooltip(found, event.clientX, event.clientY);
        }
      } else {
        hideDeviceTooltip();
      }
      if (liveDrag) return;
      const body = event.target.closest('[data-rail-body]');
      els.rails.querySelectorAll('.rail-body.has-hover').forEach(item => {
        if (item !== body) item.classList.remove('has-hover');
      });
      if (!body || event.target.closest('[data-device], [data-phase-strip], [data-occupied-zone]')) return;
      const rail = state.project.rails.find(item => item.id === body.dataset.railBody);
      if (!rail) return;
      const slot = pointToSlot(event.clientX, body, 1);
      if (!isSlotFree(rail, slot, 1)) {
        body.classList.remove('has-hover');
        return;
      }
      body.style.setProperty('--start', String(slot));
      body.style.setProperty('--span', '1');
      setHoverRadius(body, rail, slot, 1);
      body.classList.add('has-hover');
    });

    els.rails.addEventListener('mouseleave', () => {
      els.rails.querySelectorAll('.rail-body.has-hover').forEach(item => item.classList.remove('has-hover'));
      clearPreviewShifts();
      setHoveredWire(null);
      hideDeviceTooltip();
    });

    els.rails.addEventListener('pointerdown', event => {
      if (activePointerCancel) return;
      const resizeHandle = event.target.closest('[data-terminal-resize]');
      const terminalEl = event.target.closest('[data-terminal]');
      if (!resizeHandle && !terminalEl) return;
      if (event.button !== 0) return;
      if (isConfigLocked()) return;
      if (state.wireMode) return;
      event.preventDefault();
      event.stopPropagation();
      event.stopImmediatePropagation();
      hideContextMenu();
      hideDeviceTooltip();

      const id = resizeHandle?.dataset.terminalResize || terminalEl?.dataset.terminal;
      const found = findTerminal(id);
      if (!found) return;
      state.selectedTerminalId = id;
      state.editingId = null;
      state.selectedWireId = null;
      state.hoveredWireId = null;
      const startX = event.clientX;
      const initialRow = found.row;
      const initialStart = found.terminal.start;
      const initialWidth = found.terminal.width;
      const initialEnd = initialStart + initialWidth;
      const rowElement = terminalEl?.closest('[data-terminal-row]');
      const slotPx = (rowElement?.getBoundingClientRect().width || 1) / MISTRAL_SLOTS_PER_ROW;
      let moved = false;
      resizeHandle?.setPointerCapture?.(event.pointerId);
      terminalEl?.setPointerCapture?.(event.pointerId);

      function move(pointerEvent) {
        const current = findTerminal(id);
        if (!current) return;
        const deltaSlots = Math.round((pointerEvent.clientX - startX) / slotPx);
        if (Math.abs(pointerEvent.clientX - startX) > 2 || Math.abs(pointerEvent.clientY - event.clientY) > 2) moved = true;

        if (resizeHandle) {
          if (resizeHandle.dataset.edge === 'left') {
            const nextStart = clamp(initialStart + deltaSlots, 0, initialEnd - 1);
            resizeTerminal(id, 'left', nextStart, initialEnd - nextStart);
          } else {
            resizeTerminal(id, 'right', initialStart, initialWidth + deltaSlots);
          }
        } else {
          const targetRowElement = document.elementFromPoint(pointerEvent.clientX, pointerEvent.clientY)?.closest('[data-terminal-row]');
          const targetRow = targetRowElement?.dataset.terminalRow || current.row;
          const targetSlot = pointToTerminalSlot(pointerEvent.clientX, targetRowElement || rowElement, current.terminal.width);
          moveTerminalTo(targetRow, id, targetSlot);
        }
        scheduleBoardPreview();
      }

      function up() {
        const current = findTerminal(id);
        const changed = current && (
          current.row !== initialRow ||
          current.terminal.start !== initialStart ||
          current.terminal.width !== initialWidth
        );
        if (changed) {
          setStatus(resizeHandle ? 'Размер клеммника изменён.' : 'Клеммник перемещён.');
          recordHistory();
        }
        render();
      }

      trackPointerGesture(event, move, up);
    });

    els.rails.addEventListener('pointerdown', event => {
      if (activePointerCancel) return;
      const endHandle = event.target.closest('[data-wire-end]');
      const bendHandle = event.target.closest('[data-wire-bend]');
      const moveTarget = event.target.closest('[data-wire-move]');
      if (!endHandle && !bendHandle && !moveTarget) return;
      if (event.button !== 0) return;
      if (isConfigLocked()) return;
      if (bendHandle) {
        const now = Date.now();
        const key = `${bendHandle.dataset.wireBend}:${bendHandle.dataset.wireBendIndex}`;
        const previous = state.lastWireBendPointer;
        state.lastWireBendPointer = { key, time: now };
        if (previous && previous.key === key && now - previous.time < 420) {
          event.preventDefault();
          event.stopPropagation();
          deleteWireBend(bendHandle.dataset.wireBend, bendHandle.dataset.wireBendIndex);
          state.lastWireBendPointer = null;
          return;
        }
      }
      event.preventDefault();
      event.stopPropagation();
      hideContextMenu();
      hideDeviceTooltip();

      const wireId = endHandle?.dataset.wireEnd || bendHandle?.dataset.wireBend || moveTarget?.dataset.wireMove;
      const wire = findWire(wireId);
      if (!wire) return;
      if (state.selectedWireId !== wire.id) return;
      selectWire(wire.id);

      const board = els.rails.querySelector('[data-wire-layer]')?.closest('.board');
      if (!board) return;
      const startX = event.clientX;
      const startY = event.clientY;
      const initialFrom = { ...wire.from };
      const initialTo = { ...wire.to };
      const initialFromPoint = wireEndpointPosition(wire, 'from', board.getBoundingClientRect());
      const initialToPoint = wireEndpointPosition(wire, 'to', board.getBoundingClientRect());
      const initialBends = normalizeWireBends(wire.bends).map(bend => ({ ...bend }));
      const initialMidpoint = initialFromPoint && initialToPoint ? wireMidpoint(initialFromPoint, initialToPoint) : null;
      const initialBendPoints = initialMidpoint
        ? initialBends.map(bend => ({ x: initialMidpoint.x + bend.dx, y: initialMidpoint.y + bend.dy }))
        : [];
      const endpoint = endHandle?.dataset.wireEndpoint;
      const bendIndex = bendHandle ? clamp(parseInt(bendHandle.dataset.wireBendIndex, 10) || 0, 0, initialBends.length - 1) : -1;
      const isBendEdit = bendIndex >= 0;
      let moved = false;
      capturePointerSafely(endHandle, event.pointerId);
      capturePointerSafely(bendHandle, event.pointerId);
      capturePointerSafely(moveTarget, event.pointerId);

      function move(pointerEvent) {
        const current = findWire(wireId);
        if (!current) return;
        const boardRect = board.getBoundingClientRect();
        const deltaX = pointerEvent.clientX - startX;
        const deltaY = pointerEvent.clientY - startY;
        if (Math.abs(deltaX) > 2 || Math.abs(deltaY) > 2) moved = true;

        if (endpoint === 'from' || endpoint === 'to') {
          const deviceId = endpoint === 'from' ? current.fromDeviceId : current.toDeviceId;
          const snapped = snapPointToDeviceFrame(deviceId, boardRect, {
            x: pointerEvent.clientX - boardRect.left,
            y: pointerEvent.clientY - boardRect.top
          });
          if (!snapped) return;
          current[endpoint] = snapped.offset;
          const from = wireEndpointPosition(current, 'from', boardRect);
          const to = wireEndpointPosition(current, 'to', boardRect);
          const midpoint = from && to ? wireMidpoint(from, to) : null;
          if (midpoint && initialBendPoints.length) {
            current.bends = initialBendPoints.map(point => normalizeWireBend({
              dx: point.x - midpoint.x,
              dy: point.y - midpoint.y
            }));
          }
        } else if (isBendEdit) {
          const from = wireEndpointPosition(current, 'from', boardRect);
          const to = wireEndpointPosition(current, 'to', boardRect);
          if (!from || !to) return;
          const midpoint = wireMidpoint(from, to);
          current.bends = normalizeWireBends(current.bends);
          const snappedPoint = snapPointToWireGrid({
            x: pointerEvent.clientX - boardRect.left,
            y: pointerEvent.clientY - boardRect.top
          });
          current.bends[bendIndex] = normalizeWireBend({
            dx: snappedPoint.x - midpoint.x,
            dy: snappedPoint.y - midpoint.y
          });
        } else {
          const fromSnap = initialFromPoint
            ? snapPointToDeviceFrame(current.fromDeviceId, boardRect, { x: initialFromPoint.x + deltaX, y: initialFromPoint.y + deltaY })
            : null;
          const toSnap = initialToPoint
            ? snapPointToDeviceFrame(current.toDeviceId, boardRect, { x: initialToPoint.x + deltaX, y: initialToPoint.y + deltaY })
            : null;
          current.from = fromSnap?.offset || normalizeWirePoint({ dx: initialFrom.dx + deltaX, dy: initialFrom.dy + deltaY });
          current.to = toSnap?.offset || normalizeWirePoint({ dx: initialTo.dx + deltaX, dy: initialTo.dy + deltaY });
          const from = wireEndpointPosition(current, 'from', boardRect);
          const to = wireEndpointPosition(current, 'to', boardRect);
          const midpoint = from && to ? wireMidpoint(from, to) : null;
          current.bends = midpoint && initialBendPoints.length
            ? initialBendPoints.map(point => {
              const snappedPoint = snapPointToWireGrid({
                x: point.x + deltaX,
                y: point.y + deltaY
              });
              return normalizeWireBend({
                dx: snappedPoint.x - midpoint.x,
                dy: snappedPoint.y - midpoint.y
              });
            })
            : initialBends.map(bend => normalizeWireBend({ dx: bend.dx + deltaX, dy: bend.dy + deltaY }));
        }
        scheduleWireLayerFrame();
      }

      function up() {
        if (moved) {
          setStatus(isBendEdit ? 'Излом провода перемещён.' : endpoint ? 'Точка провода перемещена.' : 'Провод перемещён.');
          recordHistory();
        }
        render();
      }

      trackPointerGesture(event, move, up);
    });

    els.rails.addEventListener('pointerdown', event => {
      if (activePointerCancel) return;
      const deviceEl = event.target.closest('[data-device]');
      if (!deviceEl || event.target.closest('[data-resize]')) return;
      if (event.button !== 0) return;
      if (isConfigLocked()) return;
      if (state.wireMode) return;
      event.preventDefault();
      hideContextMenu();
      hideDeviceTooltip();
      const id = deviceEl.dataset.device;
      const found = findDevice(id);
      if (!found) return;
      const rect = deviceEl.getBoundingClientRect();
      const pointerOffsetX = event.clientX - rect.left;
      const pointerOffsetY = event.clientY - rect.top;
      const originBody = deviceEl.closest('[data-rail-body]');
      if (!originBody) return;

      liveDrag = {
        id,
        moved: false,
        width: found.device.width,
        originRailId: found.rail.id
      };

      deviceEl.classList.add('live-dragging');
      deviceEl.style.left = `${rect.left}px`;
      deviceEl.style.top = `${rect.top}px`;
      deviceEl.style.width = `${rect.width}px`;
      deviceEl.style.height = `${rect.height}px`;
      deviceEl.setPointerCapture?.(event.pointerId);

      function updateHover(blockLeft, clientY) {
        els.rails.querySelectorAll('.rail-body.has-hover').forEach(item => item.classList.remove('has-hover'));
        clearPreviewShifts();
        const probeX = blockLeft + rect.width / 2;
        const target = document.elementFromPoint(probeX, clientY)?.closest('[data-rail-body]');
        if (!target) return null;
        const rail = state.project.rails.find(item => item.id === target.dataset.railBody);
        if (!rail) return null;
        const slot = pointToSlotFromLeft(blockLeft, target, found.device.width);
        const placement = resolveDeviceMovePlacement(rail, id, found.device.width, slot, found.rail.id);
        if (!placement) return null;
        target.style.setProperty('--start', String(placement.start));
        target.style.setProperty('--span', String(found.device.width));
        setHoverRadius(target, rail, placement.start, found.device.width);
        target.classList.add('has-hover');
        applyPreviewShifts(rail.id, placement.shifts);
        return { rail, target, start: placement.start, shifts: placement.shifts };
      }

      function move(pointerEvent) {
        if (!liveDrag) return;
        const nextLeft = pointerEvent.clientX - pointerOffsetX;
        const nextTop = pointerEvent.clientY - pointerOffsetY;
        deviceEl.style.left = `${nextLeft}px`;
        deviceEl.style.top = `${nextTop}px`;
        if (Math.abs(pointerEvent.clientX - event.clientX) > 4 || Math.abs(pointerEvent.clientY - event.clientY) > 4) {
          liveDrag.moved = true;
        }
        updateHover(nextLeft, pointerEvent.clientY);
      }

      function up(pointerEvent) {
        hideDeviceTooltip();
        const currentLeft = parseFloat(deviceEl.style.left || `${rect.left}`);
        const dropTarget = updateHover(currentLeft, pointerEvent.clientY);
        els.rails.querySelectorAll('.rail-body.has-hover').forEach(item => item.classList.remove('has-hover'));
        clearPreviewShifts();
        const wasMoved = Boolean(liveDrag?.moved);
        if (liveDrag?.moved) {
          suppressDeviceClickUntil = Date.now() + 250;
        }
        deviceEl.classList.remove('live-dragging');
        deviceEl.style.left = '';
        deviceEl.style.top = '';
        deviceEl.style.width = '';
        deviceEl.style.height = '';

        if (!wasMoved) {
          suppressDeviceClickUntil = Date.now() + 250;
          liveDrag = null;
          cancelLiveDrag = null;
          editDevice(id);
          return;
        }

        if (dropTarget && wasMoved) {
          const current = findDevice(id);
          if (current) {
            current.rail.devices = current.rail.devices.filter(item => item.id !== id);
            for (const shift of dropTarget.shifts || []) {
              const shifted = dropTarget.rail.devices.find(item => item.id === shift.id);
              if (shifted) shifted.start = shift.start;
            }
            current.device.start = dropTarget.start;
            dropTarget.rail.devices.push(current.device);
            state.editingId = null;
            setStatus('Оборудование перемещено.');
            recordHistory();
          }
        }

        liveDrag = null;
        cancelLiveDrag = null;
        render();
      }

      cancelLiveDrag = () => {
        els.rails.querySelectorAll('.rail-body.has-hover').forEach(item => item.classList.remove('has-hover'));
        clearPreviewShifts();
        deviceEl.classList.remove('live-dragging');
        deviceEl.style.left = '';
        deviceEl.style.top = '';
        deviceEl.style.width = '';
        deviceEl.style.height = '';
        liveDrag = null;
        cancelLiveDrag = null;
        hideDeviceTooltip();
        render();
        setStatus('Перетаскивание отменено.');
      };

      cancelLiveDrag = trackPointerGesture(event, move, up, cancelLiveDrag);
    });

    els.rails.addEventListener('dragstart', event => {
      if (isConfigLocked()) {
        event.preventDefault();
        return;
      }
      const consumerEl = event.target.closest('[data-consumer]');
      if (consumerEl) {
        state.draggingConsumerId = consumerEl.dataset.consumer;
        consumerEl.classList.add('dragging');
        event.dataTransfer.effectAllowed = 'move';
        event.dataTransfer.setData('text/plain', state.draggingConsumerId);
        hideContextMenu();
        return;
      }
      const consumerSection = event.target.closest('[data-consumer-section]');
      if (consumerSection && event.target.closest('.consumer-section-title')) {
        state.draggingConsumerSection = consumerSection.dataset.consumerSection;
        consumerSection.classList.add('dragging');
        event.dataTransfer.effectAllowed = 'move';
        event.dataTransfer.setData('text/plain', state.draggingConsumerSection);
        hideContextMenu();
        return;
      }
      const deviceEl = event.target.closest('[data-device]');
      if (deviceEl) {
        event.preventDefault();
        return;
      }
      if (resizingDeviceId) {
        event.preventDefault();
        return;
      }
      const railEl = event.target.closest('.rail');
      if (railEl && event.target.closest('.rail-head')) {
        dragRailId = railEl.dataset.rail;
        railEl.classList.add('dragging');
        event.dataTransfer.setData('text/plain', dragRailId);
      } else {
        event.preventDefault();
      }
    });

    els.rails.addEventListener('dragend', event => {
      if (state.draggingConsumerSection) {
        suppressConsumerSectionClickUntil = Date.now() + 200;
      }
      if (state.draggingConsumerId) {
        suppressConsumerClickUntil = Date.now() + 200;
      }
      event.target.closest('.rail')?.classList.remove('dragging');
      event.target.closest('[data-consumer]')?.classList.remove('dragging');
      event.target.closest('[data-consumer-section]')?.classList.remove('dragging');
      clearConsumerDropIndicators();
      state.draggingConsumerId = null;
      state.draggingConsumerSection = null;
      dragDevice = null;
      dragRailId = null;
    });

    els.rails.addEventListener('dragover', event => {
      if (state.draggingConsumerSection) {
        const section = event.target.closest('[data-consumer-section]');
        clearConsumerDropIndicators();
        if (section && section.dataset.consumerSection !== state.draggingConsumerSection) {
          event.preventDefault();
          event.dataTransfer.dropEffect = 'move';
          const after = event.clientY >= section.getBoundingClientRect().top + section.offsetHeight / 2;
          section.classList.toggle('drop-before', !after);
          section.classList.toggle('drop-after', after);
        }
        return;
      }
      if (state.draggingConsumerId) {
        const device = event.target.closest('[data-device]');
        const section = event.target.closest('[data-consumer-section]');
        const card = event.target.closest('[data-consumer]');
        clearConsumerDropIndicators();
        if (device) {
          event.preventDefault();
          event.dataTransfer.dropEffect = 'move';
          device.classList.add('consumer-drop-target');
          return;
        }
        if (section) {
          event.preventDefault();
          event.dataTransfer.dropEffect = 'move';
          section.classList.add('drop-target');
          if (card && card.dataset.consumer !== state.draggingConsumerId) {
            const after = event.clientY >= card.getBoundingClientRect().top + card.offsetHeight / 2;
            card.classList.toggle('drop-before', !after);
            card.classList.toggle('drop-after', after);
          } else if (!card) {
            section.querySelector('.consumer-list')?.classList.add('drop-inside');
          }
        }
        return;
      }
      if (liveDrag) return;
      if (resizingDeviceId) return;
      if (dragDevice || dragRailId) event.preventDefault();
    });

    els.rails.addEventListener('drop', event => {
      if (state.draggingConsumerSection) {
        event.preventDefault();
        const targetSection = event.target.closest('[data-consumer-section]');
        const movingSection = state.draggingConsumerSection;
        clearConsumerDropIndicators();
        if (targetSection && targetSection.dataset.consumerSection !== movingSection) {
          const after = event.clientY >= targetSection.getBoundingClientRect().top + targetSection.offsetHeight / 2;
          let beforeSection = targetSection.dataset.consumerSection;
          if (after) {
            let nextSection = targetSection.nextElementSibling;
            if (nextSection?.dataset.consumerSection === movingSection) {
              nextSection = nextSection.nextElementSibling;
            }
            beforeSection = nextSection?.dataset.consumerSection || null;
          }
          if (moveConsumerGroup(movingSection, beforeSection)) {
            setStatus('Порядок групп изменён');
            recordHistory();
            render();
          }
        }
        state.draggingConsumerSection = null;
        return;
      }
      if (state.draggingConsumerId) {
        event.preventDefault();
        const targetDevice = event.target.closest('[data-device]');
        const section = event.target.closest('[data-consumer-section]');
        const targetCard = event.target.closest('[data-consumer]');
        const consumer = findConsumer(state.draggingConsumerId);
        const nextSection = section?.dataset.consumerSection;
        clearConsumerDropIndicators();
        if (consumer && targetDevice) {
          const found = findDevice(targetDevice.dataset.device);
          if (found && linkConsumerToDevice(consumer.id, found.device.id)) {
            setStatus(`Потребитель привязан к "${found.device.title || 'Без имени'}"`);
            recordHistory();
            render();
          }
          state.draggingConsumerId = null;
          return;
        }
        if (consumer && nextSection) {
          const previousSection = consumer.section;
          let beforeId = null;
          if (targetCard?.dataset.consumer === consumer.id) {
            state.draggingConsumerId = null;
            return;
          }
          if (targetCard) {
            const after = event.clientY >= targetCard.getBoundingClientRect().top + targetCard.offsetHeight / 2;
            if (after) {
              let nextCard = targetCard.nextElementSibling;
              if (nextCard?.dataset.consumer === consumer.id) {
                nextCard = nextCard.nextElementSibling;
              }
              beforeId = nextCard?.dataset.consumer || null;
            } else {
              beforeId = targetCard.dataset.consumer;
            }
          }
          if (moveConsumer(consumer.id, nextSection, beforeId)) {
            setStatus(previousSection === nextSection ? 'Порядок потребителей изменён' : 'Потребитель перемещён в другой раздел');
            recordHistory();
            render();
          }
        }
        state.draggingConsumerId = null;
        return;
      }
      if (liveDrag) return;
      if (resizingDeviceId) return;
      event.preventDefault();
      if (isConfigLocked()) return;
      const targetRailEl = event.target.closest('.rail');
      const targetBody = event.target.closest('[data-rail-body]');
      if (dragRailId && targetRailEl) {
        const from = state.project.rails.findIndex(rail => rail.id === dragRailId);
        const to = state.project.rails.findIndex(rail => rail.id === targetRailEl.dataset.rail);
        if (from >= 0 && to >= 0 && from !== to) {
          const [rail] = state.project.rails.splice(from, 1);
          state.project.rails.splice(to, 0, rail);
          setStatus('Ряд перемещён.');
          recordHistory();
          render();
        }
        return;
      }
      if (dragDevice && targetBody) {
        const found = findDevice(dragDevice);
        const rail = state.project.rails.find(item => item.id === targetBody.dataset.railBody);
        if (!found || !rail) return;
        const slot = pointToSlot(event.clientX, targetBody, found.device.width);
        const placement = resolveDeviceMovePlacement(rail, found.device.id, found.device.width, slot, found.rail.id);
        if (!placement) {
          setStatus('Для этого оборудования нет свободного места на выбранной рейке.');
          return;
        }
        found.rail.devices = found.rail.devices.filter(item => item.id !== found.device.id);
        for (const shift of placement.shifts || []) {
          const shifted = rail.devices.find(item => item.id === shift.id);
          if (shifted) shifted.start = shift.start;
        }
        found.device.start = placement.start;
        rail.devices.push(found.device);
        state.editingId = null;
        setStatus('Оборудование перемещено.');
        recordHistory();
        render();
      }
    });

    els.rails.addEventListener('pointerdown', event => {
      if (activePointerCancel) return;
      const handle = event.target.closest('[data-resize]');
      if (!handle) return;
      if (event.button !== 0) return;
      if (isConfigLocked()) return;
      event.preventDefault();
      event.stopPropagation();
      hideContextMenu();
      hideDeviceTooltip();
      const id = handle.dataset.resize;
      const edge = handle.dataset.edge;
      const found = findDevice(id);
      const body = handle.closest('[data-rail-body]');
      if (!found || !body) return;
      resizingDeviceId = id;
      handle.setPointerCapture?.(event.pointerId);
      const startX = event.clientX;
      const initialStart = found.device.start;
      const initialWidth = found.device.width;
      const initialEnd = initialStart + initialWidth;
      const slotPx = body.getBoundingClientRect().width / found.rail.slots;

      function move(pointerEvent) {
        const current = findDevice(id);
        if (!current) return;
        const deltaSlots = Math.round((pointerEvent.clientX - startX) / slotPx);
        if (edge === 'left') {
          const nextStart = clamp(initialStart + deltaSlots, 0, initialEnd - 1);
          const applied = applyLeftResizeLayout(current.rail, id, nextStart);
          if (applied === null) return;
        } else {
          const nextWidth = clamp(initialWidth + deltaSlots, 1, current.rail.slots - initialStart);
          const appliedWidth = applyResizeLayout(current.rail, id, nextWidth);
          if (appliedWidth === null) return;
        }
        state.editingId = id;
        scheduleBoardPreview();
      }

      function up() {
        const current = findDevice(id);
        resizingDeviceId = null;
        hideDeviceTooltip();
        setStatus('Размер оборудования изменён, соседние модули сдвинуты по рейке.');
        if (current && (current.device.start !== initialStart || current.device.width !== initialWidth)) {
          recordHistory();
        }
        render();
      }

      trackPointerGesture(event, move, up);
    });

    function pointToSlot(clientX, body, width) {
      const rect = body.getBoundingClientRect();
      const rail = state.project.rails.find(item => item.id === body.dataset.railBody);
      const raw = Math.floor((clientX - rect.left) / (rect.width / rail.slots));
      return clamp(raw, 0, rail.slots - width);
    }

    function pointToSlotFromLeft(leftX, body, width) {
      const rect = body.getBoundingClientRect();
      const rail = state.project.rails.find(item => item.id === body.dataset.railBody);
      const raw = Math.round((leftX - rect.left) / (rect.width / rail.slots));
      return clamp(raw, 0, rail.slots - width);
    }

    try {
      state.configLocked = JSON.parse(storage.read(LOCK_STORAGE_KEY) || 'false') === true;
    } catch {
      state.configLocked = false;
    }

    state.theme = storage.read(THEME_STORAGE_KEY) === 'dark' ? 'dark' : 'light';
    state.labelHeight = clamp(parseFloat(storage.read(LABEL_HEIGHT_STORAGE_KEY)) || 45, 24, 60);
    els.labelHeight.value = String(state.labelHeight);
    state.labelFont = LABEL_FONT_STACKS[storage.read(LABEL_FONT_STORAGE_KEY)]
      ? storage.read(LABEL_FONT_STORAGE_KEY)
      : 'manrope';
    els.labelFont.value = state.labelFont;
    const savedLabelFontWeight = Number(storage.read(LABEL_FONT_WEIGHT_STORAGE_KEY));
    state.labelFontWeight = LABEL_FONT_WEIGHTS.includes(savedLabelFontWeight) ? savedLabelFontWeight : 400;
    els.labelFontWeight.value = String(state.labelFontWeight);
    const savedLabelIconPlacement = storage.read(LABEL_ICON_PLACEMENT_STORAGE_KEY);
    state.labelIconPlacement = LABEL_ICON_PLACEMENTS.includes(savedLabelIconPlacement)
      ? savedLabelIconPlacement
      : 'top';
    els.labelIconPlacement.value = state.labelIconPlacement;
    const savedLabelCornerStyle = storage.read(LABEL_CORNER_STYLE_STORAGE_KEY);
    state.labelCornerStyle = LABEL_CORNER_STYLES.includes(savedLabelCornerStyle)
      ? savedLabelCornerStyle
      : 'straight';
    els.labelCornerStyle.value = state.labelCornerStyle;
    restoreCollapsedConsumerSections();

    const saved = storage.read(STORAGE_KEY + '-autosave');
    if (saved !== null) {
      try {
        state.project = parseImportConfig(saved);
        lastAutosave = JSON.stringify(state.project);
        setStatus('Автосохранённый проект восстановлен.');
      } catch {
        damagedAutosave = saved;
        autosavePaused = true;
        showStorageNotice('Не удалось прочитать автосохранение. Исходные данные сохранены. Скачайте их перед возобновлением записи.');
        const backup = storage.read(STORAGE_KEY + '-backup');
        if (backup !== null) {
          try {
            state.project = parseImportConfig(backup);
            setStatus('Восстановлена резервная копия. Автосохранение приостановлено.');
          } catch {
            setStatus('Не удалось прочитать резервную копию. Автосохранение приостановлено.');
          }
        }
      }
    }

    syncLockToggle();
    syncThemeToggle();
    recordHistory();
    render();
    syncIconGridChrome();
