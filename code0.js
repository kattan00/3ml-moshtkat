gdjs.introCode = {};
gdjs.introCode.localVariables = [];
gdjs.introCode.idToCallbackMap = new Map();
gdjs.introCode.GDNewObjectObjects1= [];
gdjs.introCode.GDNewObjectObjects2= [];
gdjs.introCode.GDNewTextObjects1= [];
gdjs.introCode.GDNewTextObjects2= [];
gdjs.introCode.GDNewText2Objects1= [];
gdjs.introCode.GDNewText2Objects2= [];
gdjs.introCode.GDNewSpriteObjects1= [];
gdjs.introCode.GDNewSpriteObjects2= [];


gdjs.introCode.mapOfGDgdjs_9546introCode_9546GDNewSpriteObjects1Objects = Hashtable.newFrom({"NewSprite": gdjs.introCode.GDNewSpriteObjects1});
gdjs.introCode.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "the game", false);
}
}

}


};gdjs.introCode.eventsList1 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("NewText2"), gdjs.introCode.GDNewText2Objects1);
{for(var i = 0, len = gdjs.introCode.GDNewText2Objects1.length ;i < len;++i) {
    gdjs.introCode.GDNewText2Objects1[i].hide();
}
}
{gdjs.evtTools.sound.playMusicOnChannel(runtimeScene, "ys3d msakom.mp3", 1, false, 40, 1);
}
{gdjs.evtTools.window.setFullScreen(runtimeScene, true, true);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("NewText"), gdjs.introCode.GDNewTextObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.introCode.GDNewTextObjects1.length;i<l;++i) {
    if ( gdjs.introCode.GDNewTextObjects1[i].getBehavior("Text_AutoTyping").TypingFinished(null) ) {
        isConditionTrue_0 = true;
        gdjs.introCode.GDNewTextObjects1[k] = gdjs.introCode.GDNewTextObjects1[i];
        ++k;
    }
}
gdjs.introCode.GDNewTextObjects1.length = k;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("NewText2"), gdjs.introCode.GDNewText2Objects1);
{for(var i = 0, len = gdjs.introCode.GDNewText2Objects1.length ;i < len;++i) {
    gdjs.introCode.GDNewText2Objects1[i].hide(false);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("NewSprite"), gdjs.introCode.GDNewSpriteObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.introCode.mapOfGDgdjs_9546introCode_9546GDNewSpriteObjects1Objects, runtimeScene, true, false);
if (isConditionTrue_0) {

{ //Subevents
gdjs.introCode.eventsList0(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.wasKeyReleased(runtimeScene, "Escape");
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.stopGame(runtimeScene);
}
}

}


{


let isConditionTrue_0 = false;
{
}

}


};

gdjs.introCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.introCode.GDNewObjectObjects1.length = 0;
gdjs.introCode.GDNewObjectObjects2.length = 0;
gdjs.introCode.GDNewTextObjects1.length = 0;
gdjs.introCode.GDNewTextObjects2.length = 0;
gdjs.introCode.GDNewText2Objects1.length = 0;
gdjs.introCode.GDNewText2Objects2.length = 0;
gdjs.introCode.GDNewSpriteObjects1.length = 0;
gdjs.introCode.GDNewSpriteObjects2.length = 0;

gdjs.introCode.eventsList1(runtimeScene);
gdjs.introCode.GDNewObjectObjects1.length = 0;
gdjs.introCode.GDNewObjectObjects2.length = 0;
gdjs.introCode.GDNewTextObjects1.length = 0;
gdjs.introCode.GDNewTextObjects2.length = 0;
gdjs.introCode.GDNewText2Objects1.length = 0;
gdjs.introCode.GDNewText2Objects2.length = 0;
gdjs.introCode.GDNewSpriteObjects1.length = 0;
gdjs.introCode.GDNewSpriteObjects2.length = 0;


return;

}

gdjs['introCode'] = gdjs.introCode;
