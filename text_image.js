/******************* 
 * Text_Image *
 *******************/

import { core, data, sound, util, visual, hardware } from './lib/psychojs-2026.2.5.js';
const { PsychoJS } = core;
const { TrialHandler, MultiStairHandler } = data;
const { Scheduler } = util;
//some handy aliases as in the psychopy scripts;
const { abs, sin, cos, PI: pi, sqrt } = Math;
const { round } = util;


// store info about the experiment session:
let expName = 'text_image';  // from the Builder filename that created this script
let expInfo = {
    'participant': `${util.pad(Number.parseFloat(util.randint(0, 999999)).toFixed(0), 6)}`,
    'session': '001',
};
let PILOTING = util.getUrlParameters().has('__pilotToken');

// Start code blocks for 'Before Experiment'
// init psychoJS:
const psychoJS = new PsychoJS({
  debug: true
});

// open window:
psychoJS.openWindow({
  fullscr: false,
  color: new util.Color([0,0,0]),
  units: 'height',
  waitBlanking: true,
  backgroundImage: '',
  backgroundFit: 'none',
});
// schedule the experiment:
psychoJS.schedule(psychoJS.gui.DlgFromDict({
  dictionary: expInfo,
  title: expName
}));

const flowScheduler = new Scheduler(psychoJS);
const dialogCancelScheduler = new Scheduler(psychoJS);
psychoJS.scheduleCondition(function() { return (psychoJS.gui.dialogComponent.button === 'OK'); },flowScheduler, dialogCancelScheduler);

// flowScheduler gets run if the participants presses OK
flowScheduler.add(updateInfo); // add timeStamp
flowScheduler.add(experimentInit);
flowScheduler.add(instructionsRoutineBegin());
flowScheduler.add(instructionsRoutineEachFrame());
flowScheduler.add(instructionsRoutineEnd());
flowScheduler.add(calibrationRoutineBegin());
flowScheduler.add(calibrationRoutineEachFrame());
flowScheduler.add(calibrationRoutineEnd());
flowScheduler.add(validation_instructionsRoutineBegin());
flowScheduler.add(validation_instructionsRoutineEachFrame());
flowScheduler.add(validation_instructionsRoutineEnd());
flowScheduler.add(validationRoutineBegin());
flowScheduler.add(validationRoutineEachFrame());
flowScheduler.add(validationRoutineEnd());
flowScheduler.add(inst_mainRoutineBegin());
flowScheduler.add(inst_mainRoutineEachFrame());
flowScheduler.add(inst_mainRoutineEnd());
const mainLoopScheduler = new Scheduler(psychoJS);
flowScheduler.add(mainLoopBegin(mainLoopScheduler));
flowScheduler.add(mainLoopScheduler);
flowScheduler.add(mainLoopEnd);


flowScheduler.add(inst_memRoutineBegin());
flowScheduler.add(inst_memRoutineEachFrame());
flowScheduler.add(inst_memRoutineEnd());
const memLoopScheduler = new Scheduler(psychoJS);
flowScheduler.add(memLoopBegin(memLoopScheduler));
flowScheduler.add(memLoopScheduler);
flowScheduler.add(memLoopEnd);


flowScheduler.add(export_gazeRoutineBegin());
flowScheduler.add(export_gazeRoutineEachFrame());
flowScheduler.add(export_gazeRoutineEnd());
flowScheduler.add(doneRoutineBegin());
flowScheduler.add(doneRoutineEachFrame());
flowScheduler.add(doneRoutineEnd());
flowScheduler.add(quitPsychoJS, 'Thank you for your patience.', true);

// quit if user presses Cancel in dialog box:
dialogCancelScheduler.add(quitPsychoJS, 'Thank you for your patience.', false);

psychoJS.start({
  expName: expName,
  expInfo: expInfo,
  resources: [
    // resources:
    {'name': 'man_list1.xlsx', 'path': 'man_list1.xlsx'},
    {'name': 'kirill_no.jpeg', 'path': 'kirill_no.jpeg'},
    {'name': 'daniil_no.jpeg', 'path': 'daniil_no.jpeg'},
    {'name': 'nick_no.jpeg', 'path': 'nick_no.jpeg'},
    {'name': 'max_no.jpeg', 'path': 'max_no.jpeg'},
    {'name': 'artem_no.jpeg', 'path': 'artem_no.jpeg'},
    {'name': 'ilya_with.jpeg', 'path': 'ilya_with.jpeg'},
    {'name': 'denis_with.jpeg', 'path': 'denis_with.jpeg'},
    {'name': 'alex_with.jpeg', 'path': 'alex_with.jpeg'},
    {'name': 'gleb_with.jpeg', 'path': 'gleb_with.jpeg'},
    {'name': 'pavel_with.jpeg', 'path': 'pavel_with.jpeg'},
    {'name': 'dist_roman.jpeg', 'path': 'dist_roman.jpeg'},
    {'name': 'dist_andrew.jpeg', 'path': 'dist_andrew.jpeg'},
    {'name': 'dist_tim.jpeg', 'path': 'dist_tim.jpeg'},
    {'name': 'dist_egor.jpeg', 'path': 'dist_egor.jpeg'},
    {'name': 'memory_mlist1.xlsx', 'path': 'memory_mlist1.xlsx'},
    {'name': 'test_roman.jpeg', 'path': 'test_roman.jpeg'},
    {'name': 'test_ilya.jpeg', 'path': 'test_ilya.jpeg'},
    {'name': 'test_egor.jpeg', 'path': 'test_egor.jpeg'},
    {'name': 'test_alex.jpeg', 'path': 'test_alex.jpeg'},
    {'name': 'default.png', 'path': 'https://pavlovia.org/assets/default/default.png'},
  ]
});

psychoJS.experimentLogger.setLevel(core.Logger.ServerLevel.INFO);


var currentLoop;
var frameDur;
async function updateInfo() {
  currentLoop = psychoJS.experiment;  // right now there are no loops
  expInfo['date'] = util.MonotonicClock.getDateStr();  // add a simple timestamp
  expInfo['expName'] = expName;
  expInfo['psychopyVersion'] = '2026.2.5';
  expInfo['OS'] = window.navigator.platform;


  // store frame rate of monitor if we can measure it successfully
  expInfo['frameRate'] = psychoJS.window.getActualFrameRate();
  if (typeof expInfo['frameRate'] !== 'undefined')
    frameDur = 1.0 / Math.round(expInfo['frameRate']);
  else
    frameDur = 1.0 / 60.0; // couldn't get a reliable measure so guess

  // add info from the URL:
  util.addInfoFromUrl(expInfo);
  

  
  psychoJS.experiment.dataFileName = (("." + "/") + ((((("data/" + expInfo["participant"]) + "_") + expName) + "_") + expInfo["date"]));
  psychoJS.experiment.field_separator = '\t';


  return Scheduler.Event.NEXT;
}


var instructionsClock;
var intro_text;
var start_key;
var calibrationClock;
var cal_status;
var validation_instructionsClock;
var validation_intro_text;
var validation_key;
var validationClock;
var validation_status;
var inst_mainClock;
var instr;
var key_resp_2;
var main_partClock;
var anketa;
var key_resp;
var inst_memClock;
var mem_inst;
var key_resp_3;
var memoryClock;
var mem_image;
var key_resp_4;
var export_gazeClock;
var export_text;
var export_key;
var doneClock;
var done_text;
var globalClock;
var routineTimer;
async function experimentInit() {
  // Initialize components for Routine "instructions"
  instructionsClock = new util.Clock();
  intro_text = new visual.TextStim({
    win: psychoJS.window,
    name: 'intro_text',
    text: 'Разрешите браузеру доступ к камере.\nСядьте удобно и держите голову неподвижно.\nСмотрите на каждую точку, пока она не исчезнет. Следите за ней глазами, не нужно предугатывать движение точки. Подотвиньтесь к камере поближе\n\nПосле калибровки будут контрольные точки, далее этап оценивания анкет.\n\nМы изучаем, как люди выбирают анкеты в приложениях знакомств. \nВы будете смотреть анкеты на экране. Для каждой анкеты нужно решить: нравится этот человек или нет.\nПравильных и неправильных ответов нет. Нам важно только ваше мнение.\nВеб-камера ноутбука будет следить, куда вы смотрите на экране. Видео вашего лица не сохраняется. Сохраняются только точки на экране, куда вы смотрели. \nВаши ответы никто не будет просматривать отдельно. Мы анализируем только общие данные всех участников.\nСреднее время прохождения эксперимента около 15 минут.\n\nНажмите ПРОБЕЛ чтобы продолжить.\n',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0], draggable: false, height: 0.035,  wrapWidth: 1.2, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: 0.0 
  });
  
  start_key = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  // Initialize components for Routine "calibration"
  calibrationClock = new util.Clock();
  cal_status = new visual.TextStim({
    win: psychoJS.window,
    name: 'cal_status',
    text: 'Подготовка камеры…',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0], draggable: false, height: 0.05,  wrapWidth: 1.3, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: 0.0 
  });
  
  // Initialize components for Routine "validation_instructions"
  validation_instructionsClock = new util.Clock();
  validation_intro_text = new visual.TextStim({
    win: psychoJS.window,
    name: 'validation_intro_text',
    text: 'Калибровка завершена.\nСледующим этапом будет проведена валидация. \nСмотрите на точку пока она не исчезнет.\n\nЧтобы продолжить нажмите пробел',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0], draggable: false, height: 0.05,  wrapWidth: 1.3, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: 0.0 
  });
  
  validation_key = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  // Initialize components for Routine "validation"
  validationClock = new util.Clock();
  validation_status = new visual.TextStim({
    win: psychoJS.window,
    name: 'validation_status',
    text: 'Проверка точности…',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0], draggable: false, height: 0.05,  wrapWidth: 1.3, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: 0.0 
  });
  
  // Initialize components for Routine "inst_main"
  inst_mainClock = new util.Clock();
  instr = new visual.TextStim({
    win: psychoJS.window,
    name: 'instr',
    text: 'Инструкция для основной части этап оценивания анкет:\nНа экране будут появляться анкеты людей. Рассмотрите анкету так, как в обычном приложении знакомств и примите решение:\n→ (стрелка вправо) – человек вам нравится, «лайк»;\n← (стрелка влево) – не нравится, «пропустить». \nОтвечайте, как только решите. Торопиться не нужно, но и долго думать тоже.\nВ перерывах между предъявлениями анкет, смотрите в центр экрана\n\nПожалуйста, внимательно отнеситесь к этому заданию\n\nНажмите ПРОБЕЛ, чтобы начать тренировку. \n',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0], draggable: false, height: 0.035,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: 0.0 
  });
  
  key_resp_2 = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  // Initialize components for Routine "main_part"
  main_partClock = new util.Clock();
  anketa = new visual.ImageStim({
    win : psychoJS.window,
    name : 'anketa', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [0, 0], 
    draggable: false,
    size : undefined,
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -1.0 
  });
  key_resp = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  // Initialize components for Routine "inst_mem"
  inst_memClock = new util.Clock();
  mem_inst = new visual.TextStim({
    win: psychoJS.window,
    name: 'mem_inst',
    text: 'Инструкция для этапа оценки запоминания анкет:\nСейчас вы увидите лица людей из анкет.\nПод каждым лицом – 4 варианта профессии.\nВыберите, кем работает этот человек, и нажмите клавишу с номером ответа: 1, 2, 3 или 4.\nЕсли не помните точно, выберите наиболее подходящий вариант.\nНажмите ПРОБЕЛ, чтобы начать. \n',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0], draggable: false, height: 0.035,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: 0.0 
  });
  
  key_resp_3 = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  // Initialize components for Routine "memory"
  memoryClock = new util.Clock();
  mem_image = new visual.ImageStim({
    win : psychoJS.window,
    name : 'mem_image', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [0, 0], 
    draggable: false,
    size : undefined,
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : 0.0 
  });
  key_resp_4 = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  // Initialize components for Routine "export_gaze"
  export_gazeClock = new util.Clock();
  export_text = new visual.TextStim({
    win: psychoJS.window,
    name: 'export_text',
    text: 'Эксперимент окончен.\nЧтобы скачать данные нажмите пробел.',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0], draggable: false, height: 0.05,  wrapWidth: 1.2, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: 0.0 
  });
  
  export_key = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  // Initialize components for Routine "done"
  doneClock = new util.Clock();
  done_text = new visual.TextStim({
    win: psychoJS.window,
    name: 'done_text',
    text: 'Файл отправлен в загрузки браузера.',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0], draggable: false, height: 0.05,  wrapWidth: 1.2, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: 0.0 
  });
  
  // Create some handy timers
  globalClock = new util.Clock();  // to track the time since experiment started
  routineTimer = new util.CountdownTimer();  // to track time remaining of each (non-slip) routine
  
  return Scheduler.Event.NEXT;
}


var t;
var frameN;
var continueRoutine;
var routineForceEnded;
var instructionsMaxDurationReached;
var _start_key_allKeys;
var instructionsMaxDuration;
var instructionsComponents;
function instructionsRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'instructions' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    instructionsClock.reset();
    routineTimer.reset();
    instructionsMaxDurationReached = false;
    // update component parameters for each repeat
    start_key.keys = undefined;
    start_key.rt = undefined;
    _start_key_allKeys = [];
    psychoJS.experiment.addData('instructions.started', globalClock.getTime());
    instructionsMaxDuration = null
    // keep track of which components have finished
    instructionsComponents = [];
    instructionsComponents.push(intro_text);
    instructionsComponents.push(start_key);
    
    for (const thisComponent of instructionsComponents)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}


function instructionsRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'instructions' ---
    // get current time
    t = instructionsClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *intro_text* updates
    if (t >= 0.0 && intro_text.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      intro_text.tStart = t;  // (not accounting for frame time here)
      intro_text.frameNStart = frameN;  // exact frame index
      
      intro_text.setAutoDraw(true);
    }
    
    
    // if intro_text is active this frame...
    if (intro_text.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *start_key* updates
    if (t >= 0 && start_key.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      start_key.tStart = t;  // (not accounting for frame time here)
      start_key.frameNStart = frameN;  // exact frame index
      
      // keyboard checking is just starting
      psychoJS.window.callOnFlip(function() { start_key.clock.reset(); });  // t=0 on next screen flip
      psychoJS.window.callOnFlip(function() { start_key.start(); }); // start on screen flip
      psychoJS.window.callOnFlip(function() { start_key.clearEvents(); });
    }
    
    // if start_key is active this frame...
    if (start_key.status === PsychoJS.Status.STARTED) {
      let theseKeys = start_key.getKeys({
        keyList: typeof 'space' === 'string' ? ['space'] : 'space', 
        waitRelease: false
      });
      _start_key_allKeys = _start_key_allKeys.concat(theseKeys);
      if (_start_key_allKeys.length > 0) {
        start_key.keys = _start_key_allKeys[_start_key_allKeys.length - 1].name;  // just the last key pressed
        start_key.rt = _start_key_allKeys[_start_key_allKeys.length - 1].rt;
        start_key.duration = _start_key_allKeys[_start_key_allKeys.length - 1].duration;
        // a response ends the routine
        continueRoutine = false;
      }
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    for (const thisComponent of instructionsComponents)
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
        break;
      }
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function instructionsRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'instructions' ---
    for (const thisComponent of instructionsComponents) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    psychoJS.experiment.addData('instructions.stopped', globalClock.getTime());
    // update the trial handler
    if (currentLoop instanceof MultiStairHandler) {
      currentLoop.addResponse(start_key.corr, level);
    }
    psychoJS.experiment.addData('start_key.keys', start_key.keys);
    if (typeof start_key.keys !== 'undefined') {  // we had a response
        psychoJS.experiment.addData('start_key.rt', start_key.rt);
        psychoJS.experiment.addData('start_key.duration', start_key.duration);
        routineTimer.reset();
        }
    
    start_key.stop();
    // the Routine "instructions" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var calibrationMaxDurationReached;
var calibrationMaxDuration;
var calibrationComponents;
function calibrationRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'calibration' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    calibrationClock.reset();
    routineTimer.reset();
    calibrationMaxDurationReached = false;
    // update component parameters for each repeat
    window.gazeDemo = { ready: false, error: null };
    import(new URL('./gaze.js', document.baseURI).href)
      .then(async (module) => {
        window.gazeDemo.module = module;
        await module.calibrate();
        window.gazeDemo.ready = true;
      })
      .catch((error) => { window.gazeDemo.error = error; });
    psychoJS.experiment.addData('calibration.started', globalClock.getTime());
    calibrationMaxDuration = null
    // keep track of which components have finished
    calibrationComponents = [];
    calibrationComponents.push(cal_status);
    
    for (const thisComponent of calibrationComponents)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}


function calibrationRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'calibration' ---
    // get current time
    t = calibrationClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *cal_status* updates
    if (t >= 0.0 && cal_status.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      cal_status.tStart = t;  // (not accounting for frame time here)
      cal_status.frameNStart = frameN;  // exact frame index
      
      cal_status.setAutoDraw(true);
    }
    
    
    // if cal_status is active this frame...
    if (cal_status.status === PsychoJS.Status.STARTED) {
    }
    
    if (window.gazeDemo.error) {
      cal_status.setText('Ошибка SaccadeJS: ' + window.gazeDemo.error.message +
        '\nНажмите Esc и перезагрузите страницу для повторной попытки.');
    }
    continueRoutine = !window.gazeDemo.ready;
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    for (const thisComponent of calibrationComponents)
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
        break;
      }
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function calibrationRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'calibration' ---
    for (const thisComponent of calibrationComponents) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    psychoJS.experiment.addData('calibration.stopped', globalClock.getTime());
    // the Routine "calibration" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var validation_instructionsMaxDurationReached;
var _validation_key_allKeys;
var validation_instructionsMaxDuration;
var validation_instructionsComponents;
function validation_instructionsRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'validation_instructions' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    validation_instructionsClock.reset();
    routineTimer.reset();
    validation_instructionsMaxDurationReached = false;
    // update component parameters for each repeat
    validation_key.keys = undefined;
    validation_key.rt = undefined;
    _validation_key_allKeys = [];
    psychoJS.experiment.addData('validation_instructions.started', globalClock.getTime());
    validation_instructionsMaxDuration = null
    // keep track of which components have finished
    validation_instructionsComponents = [];
    validation_instructionsComponents.push(validation_intro_text);
    validation_instructionsComponents.push(validation_key);
    
    for (const thisComponent of validation_instructionsComponents)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}


function validation_instructionsRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'validation_instructions' ---
    // get current time
    t = validation_instructionsClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *validation_intro_text* updates
    if (t >= 0.0 && validation_intro_text.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      validation_intro_text.tStart = t;  // (not accounting for frame time here)
      validation_intro_text.frameNStart = frameN;  // exact frame index
      
      validation_intro_text.setAutoDraw(true);
    }
    
    
    // if validation_intro_text is active this frame...
    if (validation_intro_text.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *validation_key* updates
    if (t >= 0 && validation_key.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      validation_key.tStart = t;  // (not accounting for frame time here)
      validation_key.frameNStart = frameN;  // exact frame index
      
      // keyboard checking is just starting
      psychoJS.window.callOnFlip(function() { validation_key.clock.reset(); });  // t=0 on next screen flip
      psychoJS.window.callOnFlip(function() { validation_key.start(); }); // start on screen flip
      psychoJS.window.callOnFlip(function() { validation_key.clearEvents(); });
    }
    
    // if validation_key is active this frame...
    if (validation_key.status === PsychoJS.Status.STARTED) {
      let theseKeys = validation_key.getKeys({
        keyList: typeof 'space' === 'string' ? ['space'] : 'space', 
        waitRelease: false
      });
      _validation_key_allKeys = _validation_key_allKeys.concat(theseKeys);
      if (_validation_key_allKeys.length > 0) {
        validation_key.keys = _validation_key_allKeys[_validation_key_allKeys.length - 1].name;  // just the last key pressed
        validation_key.rt = _validation_key_allKeys[_validation_key_allKeys.length - 1].rt;
        validation_key.duration = _validation_key_allKeys[_validation_key_allKeys.length - 1].duration;
        // a response ends the routine
        continueRoutine = false;
      }
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    for (const thisComponent of validation_instructionsComponents)
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
        break;
      }
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function validation_instructionsRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'validation_instructions' ---
    for (const thisComponent of validation_instructionsComponents) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    psychoJS.experiment.addData('validation_instructions.stopped', globalClock.getTime());
    // update the trial handler
    if (currentLoop instanceof MultiStairHandler) {
      currentLoop.addResponse(validation_key.corr, level);
    }
    psychoJS.experiment.addData('validation_key.keys', validation_key.keys);
    if (typeof validation_key.keys !== 'undefined') {  // we had a response
        psychoJS.experiment.addData('validation_key.rt', validation_key.rt);
        psychoJS.experiment.addData('validation_key.duration', validation_key.duration);
        routineTimer.reset();
        }
    
    validation_key.stop();
    // the Routine "validation_instructions" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var validationMaxDurationReached;
var validationMaxDuration;
var validationComponents;
function validationRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'validation' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    validationClock.reset();
    routineTimer.reset();
    validationMaxDurationReached = false;
    // update component parameters for each repeat
    window.gazeDemo.validationReady = false;
    window.gazeDemo.module.validate()
      .then((result) => {
        window.gazeDemo.validation = result;
        window.gazeDemo.validationReady = true;
      })
      .catch((error) => { window.gazeDemo.error = error; });
    psychoJS.experiment.addData('validation.started', globalClock.getTime());
    validationMaxDuration = null
    // keep track of which components have finished
    validationComponents = [];
    validationComponents.push(validation_status);
    
    for (const thisComponent of validationComponents)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}


function validationRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'validation' ---
    // get current time
    t = validationClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *validation_status* updates
    if (t >= 0.0 && validation_status.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      validation_status.tStart = t;  // (not accounting for frame time here)
      validation_status.frameNStart = frameN;  // exact frame index
      
      validation_status.setAutoDraw(true);
    }
    
    
    // if validation_status is active this frame...
    if (validation_status.status === PsychoJS.Status.STARTED) {
    }
    
    if (window.gazeDemo.error) {
      validation_status.setText('Ошибка проверки: ' + window.gazeDemo.error.message);
    }
    continueRoutine = !window.gazeDemo.validationReady;
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    for (const thisComponent of validationComponents)
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
        break;
      }
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function validationRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'validation' ---
    for (const thisComponent of validationComponents) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    psychoJS.experiment.addData('validation.stopped', globalClock.getTime());
    const result = window.gazeDemo.validation;
    psychoJS.experiment.addData('validation_valid_points', result.validPoints);
    psychoJS.experiment.addData('validation_median_error_px', result.medianErrorPx);
    psychoJS.experiment.addData('validation_median_error_diagonal_pct', result.medianErrorDiagonalPct);
    psychoJS.experiment.addData('validation_points_json', JSON.stringify(result.points));
    psychoJS.experiment.nextEntry();
    // the Routine "validation" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var inst_mainMaxDurationReached;
var _key_resp_2_allKeys;
var inst_mainMaxDuration;
var inst_mainComponents;
function inst_mainRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'inst_main' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    inst_mainClock.reset();
    routineTimer.reset();
    inst_mainMaxDurationReached = false;
    // update component parameters for each repeat
    key_resp_2.keys = undefined;
    key_resp_2.rt = undefined;
    _key_resp_2_allKeys = [];
    psychoJS.experiment.addData('inst_main.started', globalClock.getTime());
    inst_mainMaxDuration = null
    // keep track of which components have finished
    inst_mainComponents = [];
    inst_mainComponents.push(instr);
    inst_mainComponents.push(key_resp_2);
    
    for (const thisComponent of inst_mainComponents)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}


function inst_mainRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'inst_main' ---
    // get current time
    t = inst_mainClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *instr* updates
    if (t >= 0.0 && instr.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      instr.tStart = t;  // (not accounting for frame time here)
      instr.frameNStart = frameN;  // exact frame index
      
      instr.setAutoDraw(true);
    }
    
    
    // if instr is active this frame...
    if (instr.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *key_resp_2* updates
    if (t >= 1.0 && key_resp_2.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      key_resp_2.tStart = t;  // (not accounting for frame time here)
      key_resp_2.frameNStart = frameN;  // exact frame index
      
      // keyboard checking is just starting
      psychoJS.window.callOnFlip(function() { key_resp_2.clock.reset(); });  // t=0 on next screen flip
      psychoJS.window.callOnFlip(function() { key_resp_2.start(); }); // start on screen flip
      psychoJS.window.callOnFlip(function() { key_resp_2.clearEvents(); });
    }
    
    // if key_resp_2 is active this frame...
    if (key_resp_2.status === PsychoJS.Status.STARTED) {
      let theseKeys = key_resp_2.getKeys({
        keyList: typeof 'space' === 'string' ? ['space'] : 'space', 
        waitRelease: false
      });
      _key_resp_2_allKeys = _key_resp_2_allKeys.concat(theseKeys);
      if (_key_resp_2_allKeys.length > 0) {
        key_resp_2.keys = _key_resp_2_allKeys[_key_resp_2_allKeys.length - 1].name;  // just the last key pressed
        key_resp_2.rt = _key_resp_2_allKeys[_key_resp_2_allKeys.length - 1].rt;
        key_resp_2.duration = _key_resp_2_allKeys[_key_resp_2_allKeys.length - 1].duration;
        // a response ends the routine
        continueRoutine = false;
      }
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    for (const thisComponent of inst_mainComponents)
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
        break;
      }
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function inst_mainRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'inst_main' ---
    for (const thisComponent of inst_mainComponents) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    psychoJS.experiment.addData('inst_main.stopped', globalClock.getTime());
    // update the trial handler
    if (currentLoop instanceof MultiStairHandler) {
      currentLoop.addResponse(key_resp_2.corr, level);
    }
    psychoJS.experiment.addData('key_resp_2.keys', key_resp_2.keys);
    if (typeof key_resp_2.keys !== 'undefined') {  // we had a response
        psychoJS.experiment.addData('key_resp_2.rt', key_resp_2.rt);
        psychoJS.experiment.addData('key_resp_2.duration', key_resp_2.duration);
        routineTimer.reset();
        }
    
    key_resp_2.stop();
    // the Routine "inst_main" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var main;
function mainLoopBegin(mainLoopScheduler, snapshot) {
  return async function() {
    TrialHandler.fromSnapshot(snapshot); // update internal variables (.thisN etc) of the loop
    
    // set up handler to look after randomisation of conditions etc
    main = new TrialHandler({
      psychoJS: psychoJS,
      nReps: 1, method: TrialHandler.Method.RANDOM,
      extraInfo: expInfo, originPath: undefined,
      trialList: 'man_list1.xlsx',
      seed: undefined, name: 'main'
    });
    psychoJS.experiment.addLoop(main); // add the loop to the experiment
    currentLoop = main;  // we're now the current loop
    
    // Schedule all the trials in the trialList:
    for (const thisMain of main) {
      snapshot = main.getSnapshot();
      mainLoopScheduler.add(importConditions(snapshot));
      mainLoopScheduler.add(main_partRoutineBegin(snapshot));
      mainLoopScheduler.add(main_partRoutineEachFrame());
      mainLoopScheduler.add(main_partRoutineEnd(snapshot));
      mainLoopScheduler.add(mainLoopEndIteration(mainLoopScheduler, snapshot));
    }
    
    return Scheduler.Event.NEXT;
  }
}


async function mainLoopEnd() {
  // terminate loop
  psychoJS.experiment.removeLoop(main);
  // update the current loop from the ExperimentHandler
  if (psychoJS.experiment._unfinishedLoops.length>0)
    currentLoop = psychoJS.experiment._unfinishedLoops.at(-1);
  else
    currentLoop = psychoJS.experiment;  // so we use addData from the experiment
  return Scheduler.Event.NEXT;
}


function mainLoopEndIteration(scheduler, snapshot) {
  // ------Prepare for next entry------
  return async function () {
    if (typeof snapshot !== 'undefined') {
      // ------Check if user ended loop early------
      if (snapshot.finished) {
        // Check for and save orphaned data
        if (psychoJS.experiment.isEntryEmpty()) {
          psychoJS.experiment.nextEntry(snapshot);
        }
        scheduler.stop();
      } else {
        psychoJS.experiment.nextEntry(snapshot);
      }
    return Scheduler.Event.NEXT;
    }
  };
}


var mem;
function memLoopBegin(memLoopScheduler, snapshot) {
  return async function() {
    TrialHandler.fromSnapshot(snapshot); // update internal variables (.thisN etc) of the loop
    
    // set up handler to look after randomisation of conditions etc
    mem = new TrialHandler({
      psychoJS: psychoJS,
      nReps: 1, method: TrialHandler.Method.RANDOM,
      extraInfo: expInfo, originPath: undefined,
      trialList: 'memory_mlist1.xlsx',
      seed: undefined, name: 'mem'
    });
    psychoJS.experiment.addLoop(mem); // add the loop to the experiment
    currentLoop = mem;  // we're now the current loop
    
    // Schedule all the trials in the trialList:
    for (const thisMem of mem) {
      snapshot = mem.getSnapshot();
      memLoopScheduler.add(importConditions(snapshot));
      memLoopScheduler.add(memoryRoutineBegin(snapshot));
      memLoopScheduler.add(memoryRoutineEachFrame());
      memLoopScheduler.add(memoryRoutineEnd(snapshot));
      memLoopScheduler.add(memLoopEndIteration(memLoopScheduler, snapshot));
    }
    
    return Scheduler.Event.NEXT;
  }
}


async function memLoopEnd() {
  // terminate loop
  psychoJS.experiment.removeLoop(mem);
  // update the current loop from the ExperimentHandler
  if (psychoJS.experiment._unfinishedLoops.length>0)
    currentLoop = psychoJS.experiment._unfinishedLoops.at(-1);
  else
    currentLoop = psychoJS.experiment;  // so we use addData from the experiment
  return Scheduler.Event.NEXT;
}


function memLoopEndIteration(scheduler, snapshot) {
  // ------Prepare for next entry------
  return async function () {
    if (typeof snapshot !== 'undefined') {
      // ------Check if user ended loop early------
      if (snapshot.finished) {
        // Check for and save orphaned data
        if (psychoJS.experiment.isEntryEmpty()) {
          psychoJS.experiment.nextEntry(snapshot);
        }
        scheduler.stop();
      } else {
        psychoJS.experiment.nextEntry(snapshot);
      }
    return Scheduler.Event.NEXT;
    }
  };
}


var main_partMaxDurationReached;
var _key_resp_allKeys;
var main_partMaxDuration;
var main_partComponents;
function main_partRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'main_part' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    main_partClock.reset();
    routineTimer.reset();
    main_partMaxDurationReached = false;
    // update component parameters for each repeat
    psychoJS.window.callOnFlip(() => window.gazeDemo.module.beginTrial(main.thisN + 1));
    anketa.setImage(im_1);
    key_resp.keys = undefined;
    key_resp.rt = undefined;
    _key_resp_allKeys = [];
    psychoJS.experiment.addData('main_part.started', globalClock.getTime());
    main_partMaxDuration = null
    // keep track of which components have finished
    main_partComponents = [];
    main_partComponents.push(anketa);
    main_partComponents.push(key_resp);
    
    for (const thisComponent of main_partComponents)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}


function main_partRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'main_part' ---
    // get current time
    t = main_partClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *anketa* updates
    if (t >= 0.0 && anketa.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      anketa.tStart = t;  // (not accounting for frame time here)
      anketa.frameNStart = frameN;  // exact frame index
      
      anketa.setAutoDraw(true);
    }
    
    
    // if anketa is active this frame...
    if (anketa.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *key_resp* updates
    if (t >= 0.5 && key_resp.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      key_resp.tStart = t;  // (not accounting for frame time here)
      key_resp.frameNStart = frameN;  // exact frame index
      
      // keyboard checking is just starting
      psychoJS.window.callOnFlip(function() { key_resp.clock.reset(); });  // t=0 on next screen flip
      psychoJS.window.callOnFlip(function() { key_resp.start(); }); // start on screen flip
      psychoJS.window.callOnFlip(function() { key_resp.clearEvents(); });
    }
    
    // if key_resp is active this frame...
    if (key_resp.status === PsychoJS.Status.STARTED) {
      let theseKeys = key_resp.getKeys({
        keyList: typeof ['left','right'] === 'string' ? [['left','right']] : ['left','right'], 
        waitRelease: false
      });
      _key_resp_allKeys = _key_resp_allKeys.concat(theseKeys);
      if (_key_resp_allKeys.length > 0) {
        key_resp.keys = _key_resp_allKeys[_key_resp_allKeys.length - 1].name;  // just the last key pressed
        key_resp.rt = _key_resp_allKeys[_key_resp_allKeys.length - 1].rt;
        key_resp.duration = _key_resp_allKeys[_key_resp_allKeys.length - 1].duration;
        // a response ends the routine
        continueRoutine = false;
      }
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    for (const thisComponent of main_partComponents)
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
        break;
      }
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function main_partRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'main_part' ---
    for (const thisComponent of main_partComponents) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    psychoJS.experiment.addData('main_part.stopped', globalClock.getTime());
    window.gazeDemo.module.endTrial();
    psychoJS.experiment.addData('gaze_trial', main.thisN + 1);
    psychoJS.experiment.nextEntry();
    // update the trial handler
    if (currentLoop instanceof MultiStairHandler) {
      currentLoop.addResponse(key_resp.corr, level);
    }
    psychoJS.experiment.addData('key_resp.keys', key_resp.keys);
    if (typeof key_resp.keys !== 'undefined') {  // we had a response
        psychoJS.experiment.addData('key_resp.rt', key_resp.rt);
        psychoJS.experiment.addData('key_resp.duration', key_resp.duration);
        routineTimer.reset();
        }
    
    key_resp.stop();
    // the Routine "main_part" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var inst_memMaxDurationReached;
var _key_resp_3_allKeys;
var inst_memMaxDuration;
var inst_memComponents;
function inst_memRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'inst_mem' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    inst_memClock.reset();
    routineTimer.reset();
    inst_memMaxDurationReached = false;
    // update component parameters for each repeat
    key_resp_3.keys = undefined;
    key_resp_3.rt = undefined;
    _key_resp_3_allKeys = [];
    psychoJS.experiment.addData('inst_mem.started', globalClock.getTime());
    inst_memMaxDuration = null
    // keep track of which components have finished
    inst_memComponents = [];
    inst_memComponents.push(mem_inst);
    inst_memComponents.push(key_resp_3);
    
    for (const thisComponent of inst_memComponents)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}


function inst_memRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'inst_mem' ---
    // get current time
    t = inst_memClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *mem_inst* updates
    if (t >= 0.0 && mem_inst.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      mem_inst.tStart = t;  // (not accounting for frame time here)
      mem_inst.frameNStart = frameN;  // exact frame index
      
      mem_inst.setAutoDraw(true);
    }
    
    
    // if mem_inst is active this frame...
    if (mem_inst.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *key_resp_3* updates
    if (t >= 0.5 && key_resp_3.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      key_resp_3.tStart = t;  // (not accounting for frame time here)
      key_resp_3.frameNStart = frameN;  // exact frame index
      
      // keyboard checking is just starting
      psychoJS.window.callOnFlip(function() { key_resp_3.clock.reset(); });  // t=0 on next screen flip
      psychoJS.window.callOnFlip(function() { key_resp_3.start(); }); // start on screen flip
      psychoJS.window.callOnFlip(function() { key_resp_3.clearEvents(); });
    }
    
    // if key_resp_3 is active this frame...
    if (key_resp_3.status === PsychoJS.Status.STARTED) {
      let theseKeys = key_resp_3.getKeys({
        keyList: typeof 'space' === 'string' ? ['space'] : 'space', 
        waitRelease: false
      });
      _key_resp_3_allKeys = _key_resp_3_allKeys.concat(theseKeys);
      if (_key_resp_3_allKeys.length > 0) {
        key_resp_3.keys = _key_resp_3_allKeys[_key_resp_3_allKeys.length - 1].name;  // just the last key pressed
        key_resp_3.rt = _key_resp_3_allKeys[_key_resp_3_allKeys.length - 1].rt;
        key_resp_3.duration = _key_resp_3_allKeys[_key_resp_3_allKeys.length - 1].duration;
        // a response ends the routine
        continueRoutine = false;
      }
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    for (const thisComponent of inst_memComponents)
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
        break;
      }
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function inst_memRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'inst_mem' ---
    for (const thisComponent of inst_memComponents) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    psychoJS.experiment.addData('inst_mem.stopped', globalClock.getTime());
    // update the trial handler
    if (currentLoop instanceof MultiStairHandler) {
      currentLoop.addResponse(key_resp_3.corr, level);
    }
    psychoJS.experiment.addData('key_resp_3.keys', key_resp_3.keys);
    if (typeof key_resp_3.keys !== 'undefined') {  // we had a response
        psychoJS.experiment.addData('key_resp_3.rt', key_resp_3.rt);
        psychoJS.experiment.addData('key_resp_3.duration', key_resp_3.duration);
        routineTimer.reset();
        }
    
    key_resp_3.stop();
    // the Routine "inst_mem" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var memoryMaxDurationReached;
var _key_resp_4_allKeys;
var memoryMaxDuration;
var memoryComponents;
function memoryRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'memory' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    memoryClock.reset();
    routineTimer.reset();
    memoryMaxDurationReached = false;
    // update component parameters for each repeat
    mem_image.setImage(mem_test);
    key_resp_4.keys = undefined;
    key_resp_4.rt = undefined;
    _key_resp_4_allKeys = [];
    psychoJS.experiment.addData('memory.started', globalClock.getTime());
    memoryMaxDuration = null
    // keep track of which components have finished
    memoryComponents = [];
    memoryComponents.push(mem_image);
    memoryComponents.push(key_resp_4);
    
    for (const thisComponent of memoryComponents)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}


function memoryRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'memory' ---
    // get current time
    t = memoryClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *mem_image* updates
    if (t >= 0.0 && mem_image.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      mem_image.tStart = t;  // (not accounting for frame time here)
      mem_image.frameNStart = frameN;  // exact frame index
      
      mem_image.setAutoDraw(true);
    }
    
    
    // if mem_image is active this frame...
    if (mem_image.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *key_resp_4* updates
    if (t >= 0.5 && key_resp_4.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      key_resp_4.tStart = t;  // (not accounting for frame time here)
      key_resp_4.frameNStart = frameN;  // exact frame index
      
      // keyboard checking is just starting
      psychoJS.window.callOnFlip(function() { key_resp_4.clock.reset(); });  // t=0 on next screen flip
      psychoJS.window.callOnFlip(function() { key_resp_4.start(); }); // start on screen flip
      psychoJS.window.callOnFlip(function() { key_resp_4.clearEvents(); });
    }
    
    // if key_resp_4 is active this frame...
    if (key_resp_4.status === PsychoJS.Status.STARTED) {
      let theseKeys = key_resp_4.getKeys({
        keyList: typeof ['1','2','3','4'] === 'string' ? [['1','2','3','4']] : ['1','2','3','4'], 
        waitRelease: false
      });
      _key_resp_4_allKeys = _key_resp_4_allKeys.concat(theseKeys);
      if (_key_resp_4_allKeys.length > 0) {
        key_resp_4.keys = _key_resp_4_allKeys[_key_resp_4_allKeys.length - 1].name;  // just the last key pressed
        key_resp_4.rt = _key_resp_4_allKeys[_key_resp_4_allKeys.length - 1].rt;
        key_resp_4.duration = _key_resp_4_allKeys[_key_resp_4_allKeys.length - 1].duration;
        // was this correct?
        if (key_resp_4.keys == answ) {
            key_resp_4.corr = 1;
        } else {
            key_resp_4.corr = 0;
        }
        // a response ends the routine
        continueRoutine = false;
      }
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    for (const thisComponent of memoryComponents)
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
        break;
      }
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function memoryRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'memory' ---
    for (const thisComponent of memoryComponents) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    psychoJS.experiment.addData('memory.stopped', globalClock.getTime());
    // was no response the correct answer?!
    if (key_resp_4.keys === undefined) {
      if (['None','none',undefined].includes(answ)) {
         key_resp_4.corr = 1;  // correct non-response
      } else {
         key_resp_4.corr = 0;  // failed to respond (incorrectly)
      }
    }
    // store data for current loop
    // update the trial handler
    if (currentLoop instanceof MultiStairHandler) {
      currentLoop.addResponse(key_resp_4.corr, level);
    }
    psychoJS.experiment.addData('key_resp_4.keys', key_resp_4.keys);
    psychoJS.experiment.addData('key_resp_4.corr', key_resp_4.corr);
    if (typeof key_resp_4.keys !== 'undefined') {  // we had a response
        psychoJS.experiment.addData('key_resp_4.rt', key_resp_4.rt);
        psychoJS.experiment.addData('key_resp_4.duration', key_resp_4.duration);
        routineTimer.reset();
        }
    
    key_resp_4.stop();
    // the Routine "memory" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var export_gazeMaxDurationReached;
var _export_key_allKeys;
var export_gazeMaxDuration;
var export_gazeComponents;
function export_gazeRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'export_gaze' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    export_gazeClock.reset();
    routineTimer.reset();
    export_gazeMaxDurationReached = false;
    // update component parameters for each repeat
    export_key.keys = undefined;
    export_key.rt = undefined;
    _export_key_allKeys = [];
    psychoJS.experiment.addData('export_gaze.started', globalClock.getTime());
    export_gazeMaxDuration = null
    // keep track of which components have finished
    export_gazeComponents = [];
    export_gazeComponents.push(export_text);
    export_gazeComponents.push(export_key);
    
    for (const thisComponent of export_gazeComponents)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}


function export_gazeRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'export_gaze' ---
    // get current time
    t = export_gazeClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *export_text* updates
    if (t >= 0.0 && export_text.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      export_text.tStart = t;  // (not accounting for frame time here)
      export_text.frameNStart = frameN;  // exact frame index
      
      export_text.setAutoDraw(true);
    }
    
    
    // if export_text is active this frame...
    if (export_text.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *export_key* updates
    if (t >= 1 && export_key.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      export_key.tStart = t;  // (not accounting for frame time here)
      export_key.frameNStart = frameN;  // exact frame index
      
      // keyboard checking is just starting
      psychoJS.window.callOnFlip(function() { export_key.clock.reset(); });  // t=0 on next screen flip
      psychoJS.window.callOnFlip(function() { export_key.start(); }); // start on screen flip
      psychoJS.window.callOnFlip(function() { export_key.clearEvents(); });
    }
    
    // if export_key is active this frame...
    if (export_key.status === PsychoJS.Status.STARTED) {
      let theseKeys = export_key.getKeys({
        keyList: typeof 'space' === 'string' ? ['space'] : 'space', 
        waitRelease: false
      });
      _export_key_allKeys = _export_key_allKeys.concat(theseKeys);
      if (_export_key_allKeys.length > 0) {
        export_key.keys = _export_key_allKeys[_export_key_allKeys.length - 1].name;  // just the last key pressed
        export_key.rt = _export_key_allKeys[_export_key_allKeys.length - 1].rt;
        export_key.duration = _export_key_allKeys[_export_key_allKeys.length - 1].duration;
        // a response ends the routine
        continueRoutine = false;
      }
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    for (const thisComponent of export_gazeComponents)
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
        break;
      }
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function export_gazeRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'export_gaze' ---
    for (const thisComponent of export_gazeComponents) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    psychoJS.experiment.addData('export_gaze.stopped', globalClock.getTime());
    // update the trial handler
    if (currentLoop instanceof MultiStairHandler) {
      currentLoop.addResponse(export_key.corr, level);
    }
    psychoJS.experiment.addData('export_key.keys', export_key.keys);
    if (typeof export_key.keys !== 'undefined') {  // we had a response
        psychoJS.experiment.addData('export_key.rt', export_key.rt);
        psychoJS.experiment.addData('export_key.duration', export_key.duration);
        routineTimer.reset();
        }
    
    export_key.stop();
    const gazeRows = window.gazeDemo.module.downloadCsv(expInfo['participant']);
    psychoJS.experiment.addData('gaze_samples', gazeRows);
    const csvContent = psychoJS.experiment.getResultAsCsv();
    const fileName = `${expInfo['participant']}_${expName}_${expInfo['date']}.csv`;
    util.offerDataForDownload(fileName, csvContent, 'text/csv');
    // the Routine "export_gaze" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var doneMaxDurationReached;
var doneMaxDuration;
var doneComponents;
function doneRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'done' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    doneClock.reset(routineTimer.getTime());
    routineTimer.add(1.500000);
    doneMaxDurationReached = false;
    // update component parameters for each repeat
    psychoJS.experiment.addData('done.started', globalClock.getTime());
    doneMaxDuration = null
    // keep track of which components have finished
    doneComponents = [];
    doneComponents.push(done_text);
    
    for (const thisComponent of doneComponents)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}


var frameRemains;
function doneRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'done' ---
    // get current time
    t = doneClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *done_text* updates
    if (t >= 0.0 && done_text.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      done_text.tStart = t;  // (not accounting for frame time here)
      done_text.frameNStart = frameN;  // exact frame index
      
      done_text.setAutoDraw(true);
    }
    
    
    // if done_text is active this frame...
    if (done_text.status === PsychoJS.Status.STARTED) {
    }
    
    frameRemains = 0.0 + 1.5 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
    if (done_text.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      // keep track of stop time/frame for later
      done_text.tStop = t;  // not accounting for scr refresh
      done_text.frameNStop = frameN;  // exact frame index
      // update status
      done_text.status = PsychoJS.Status.FINISHED;
      done_text.setAutoDraw(false);
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    for (const thisComponent of doneComponents)
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
        break;
      }
    
    // refresh the screen if continuing
    if (continueRoutine && routineTimer.getTime() > 0) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function doneRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'done' ---
    for (const thisComponent of doneComponents) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    psychoJS.experiment.addData('done.stopped', globalClock.getTime());
    if (routineForceEnded) {
        routineTimer.reset();} else if (doneMaxDurationReached) {
        doneClock.add(doneMaxDuration);
    } else {
        doneClock.add(1.500000);
    }
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


function importConditions(currentLoop) {
  return async function () {
    psychoJS.importAttributes(currentLoop.getCurrentTrial());
    return Scheduler.Event.NEXT;
    };
}


async function quitPsychoJS(message, isCompleted) {
  // Check for and save orphaned data
  if (psychoJS.experiment.isEntryEmpty()) {
    psychoJS.experiment.nextEntry();
  }
  psychoJS.window.close();
  psychoJS.quit({message: message, isCompleted: isCompleted});
  
  return Scheduler.Event.QUIT;
}
