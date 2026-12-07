//=============================================================================
// VisuStella MZ - Map Camera Zoom
// VisuMZ_4_MapCameraZoom.js
//=============================================================================

var Imported = Imported || {};
Imported.VisuMZ_4_MapCameraZoom = true;

var VisuMZ = VisuMZ || {};
VisuMZ.MapCameraZoom = VisuMZ.MapCameraZoom || {};
VisuMZ.MapCameraZoom.version = 1.09;

//=============================================================================
 /*:
 * @target MZ
 * @plugindesc [RPG Maker MZ] [Tier 4] [Version 1.09] [MapCameraZoom]
 * @author VisuStella
 * @url http://www.yanfly.moe/wiki/Map_Camera_Zoom_VisuStella_MZ
 * @orderAfter VisuMZ_0_CoreEngine
 *
 * @help
 * ============================================================================
 * Introduction
 * ============================================================================
 *
 * This plugin enables the ability to zoom the in-game camera inward and make
 * the visible game area larger and more focused. The camera can also focus on
 * events or specific tiles other than just the player, making it helpful for
 * cutscenes. Easing accessibility also makes the zoom and camera shifts more
 * soft and less rough feeling.
 *
 * Features include all (but not limited to) the following:
 * 
 * * Zoom ability allows the camera to zoom inward and enlarge the focal point.
 * * Auto-zoom notetag allows for the camera to automatically shift when
 *   entering specific maps.
 * * Camera focus function allows the game camera to instantly move over to the
 *   target event or target tile.
 * * Easing accessibility allow for smoothing zooming and camera focus changes
 *   alongside dedicated wait time control.
 * * Wait for Zoom and Wait for Camera Focus plugin commands are available for
 *   more on the go flexibility in eventing.
 *
 * ============================================================================
 * Requirements
 * ============================================================================
 *
 * This plugin is made for RPG Maker MZ. This will not work in other iterations
 * of RPG Maker.
 *
 * ------ Tier 4 ------
 *
 * This plugin is a Tier 4 plugin. Place it under other plugins of lower tier
 * value on your Plugin Manager list (ie: 0, 1, 2, 3, 4, 5). This is to ensure
 * that your plugins will have the best compatibility with the rest of the
 * VisuStella MZ library.
 *
 * ============================================================================
 * Caution
 * ============================================================================
 * 
 * When using this plugin, there are things to be cautious about.
 * 
 * ---
 * 
 * Screen Tearing
 * 
 * When using non-whole odd numbers like 1.3, 1.5, and 1.7, the likelihood of
 * there being a "screen tearing" effect for the tilemap or for sprites is
 * greatly increased. This can be avoided by having sprites with a pixel-worth
 * of buffering space or by just simply avoiding to use non-whole odd numbers
 * altogether.
 * 
 * ---
 *
 * ============================================================================
 * Major Changes
 * ============================================================================
 *
 * This plugin adds some new hard-coded features to RPG Maker MZ's functions.
 * The following is a list of them.
 *
 * ---
 * 
 * Sprites No Longer Smoothed
 * 
 * When using this plugin, certain resources like on-map character sprites and
 * some tile sprites will have bitmap smoothing removed. The reason for this is
 * due to PixiJS's texture bleeding problem when the sprites are zoomed in. If
 * left alone, this causes an ugly filmy border around the edges of the
 * sprite's dimensions that are otherwise an eye-sore to look at.
 * 
 * ---
 *
 * ============================================================================
 * VisuStella MZ Compatibility
 * ============================================================================
 *
 * While this plugin is compatible with the majority of the VisuStella MZ
 * plugin library, it is not compatible with specific plugins or specific
 * features. This section will highlight the main plugins/features that will
 * not be compatible with this plugin or put focus on how the make certain
 * features compatible.
 *
 * ---
 * 
 * VisuMZ_0_CoreEngine
 * 
 * Having the VisuMZ Core Engine installed will enable you to use easing when
 * it comes to zooming and camera panning.
 * 
 * ---
 * 
 * Picture Zooming
 * 
 * If you are NOT using the VisuMZ Core Engine, pictures will be bound to the
 * zoom scale. This is NOT a bug. If you are using pictures in a completely
 * vanilla RPG Maker MZ project without any plugins installed and enter a
 * battle, the battle zoom will also make the pictures zoom in as well.
 * 
 * ---
 *
 * ============================================================================
 * Notetags
 * ============================================================================
 *
 * The following are notetags that have been added through this plugin. These
 * notetags will not work with your game if this plugin is OFF or not present.
 *
 * ---
 * 
 * === Map-Related Notetags ===
 * 
 * ---
 *
 * <Zoom: x%>
 * <AutoZoom: x%>
 * <Auto Zoom: x%>
 *
 * - Used for: Map Notetags
 * - Causes the game camera to automatically zoom to x% when entering a map
 *   with this notetag.
 *   - This does NOT reverse itself when exiting the map. The zoom settings
 *     will carry over to other maps unless those maps have their own auto-zoom
 *     notetag present.
 * - The notetag variants do the same thing. Which you choose to use is
 *   entirely up to personal preference.
 * - Replace 'x' with a percentage value above 100% to represent the zoom scale
 *   you wish to change to when entering this map.
 *
 * ---
 *
 * ============================================================================
 * Plugin Commands
 * ============================================================================
 *
 * The following are Plugin Commands that come with this plugin. They can be
 * accessed through the Plugin Command event command.
 *
 * ---
 * 
 * === Camera Plugin Commands ===
 * 
 * ---
 *
 * Camera: Focus Player
 * - Puts the camera focus on the player character.
 *
 *   Duration:
 *   - How many frames should it take to finish focus?
 *   - 60 frames = 1 second.
 *
 *   Easing Type:
 *   - Select which easing type you wish to apply.
 *   - Requires VisuMZ_0_CoreEngine!
 *
 * ---
 *
 * Camera: Focus Target Event
 * - Puts the camera focus on target event.
 *
 *   Event ID:
 *   - Insert the ID of the event to focus on.
 *   - Use 0 for this event.
 *   - You may use JavaScript code.
 *
 *   Duration:
 *   - How many frames should it take to finish focus?
 *   - 60 frames = 1 second.
 *
 *   Easing Type:
 *   - Select which easing type you wish to apply.
 *   - Requires VisuMZ_0_CoreEngine!
 *
 * ---
 *
 * Camera: Focus Target Tile
 * - Puts the camera focus on target map tile.
 *
 *   Map Tile X:
 *   - What is the X coordinate of the target map tile?
 *   - You may use JavaScript code.
 *
 *   Map Tile Y:
 *   - What is the Y coordinate of the target map tile?
 *   - You may use JavaScript code.
 *
 *   Duration:
 *   - How many frames should it take to finish focus?
 *   - 60 frames = 1 second.
 *
 *   Easing Type:
 *   - Select which easing type you wish to apply.
 *   - Requires VisuMZ_0_CoreEngine!
 *
 * ---
 *
 * Camera: Wait for Focus
 * - Waits for camera focus to finish changing before continuing.
 *
 * ---
 * 
 * === Zoom Plugin Commands ===
 * 
 * ---
 *
 * Zoom: Change Zoom
 * - Change the current zoom amount.
 *
 *   Target Zoom Scale:
 *   - What is the target zoom scale?
 *   - 1.0 = 100%; 1.5 = 150%; 2.0 = 200%;
 *
 *   Duration:
 *   - How many frames should it take to finish zooming?
 *   - 60 frames = 1 second.
 *
 *   Easing Type:
 *   - Select which easing type you wish to apply.
 *   - Requires VisuMZ_0_CoreEngine!
 *
 * ---
 *
 * Zoom: Wait for Zoom
 * - Waits for zoom to finish changing before continuing.
 *
 * ---
 *
 * ============================================================================
 * Plugin Parameters: General Settings
 * ============================================================================
 *
 * These are the general settings used for the Map Camera Zoom plugin.
 *
 * ---
 *
 * Settings
 * 
 *   Default Zoom:
 *   - What is the default zoom value?
 *   - 1.0 = 100%; 1.5 = 150%; 2.0 = 200%;
 * 
 *   Adapt Battle Encounter Ani:
 *   - Adapt the battle encounter zoom effect?
 *   - Occurs when entering battle from the map.
 * 
 *   Force Pixelated Map:
 *   - Force the map's tilesets to be rendered in pixelated form regardless of
 *     what other plugins may do.
 *   - This is primarily for pixel art games that would look better with more
 *     pixelated tiles when zoomed in.
 *
 * ---
 * 
 * Compatibility
 * 
 *   Map Lock Adjust:
 *   - Adjusts the Map Lock effect to the map's display position when exiting
 *     menus.
 *   - For VisuMZ_4_VisualParallaxes.
 *   - Best left false unless you know what you're doing.
 * 
 *   Zoom Round Up?
 *   - While zooming, change the rounding effect to round up or round down?
 *   - Depending on the artistic style your game is going for, you may prefer
 *     for sprite positions to round up or round down.
 * 
 * ---
 *
 * ============================================================================
 * Terms of Use
 * ============================================================================
 *
 * 1. These plugins may be used in free or commercial games provided that they
 * have been acquired through legitimate means at VisuStella.com and/or any
 * other official approved VisuStella sources. Exceptions and special
 * circumstances that may prohibit usage will be listed on VisuStella.com.
 * 
 * 2. All of the listed coders found in the Credits section of this plugin must
 * be given credit in your games or credited as a collective under the name:
 * "VisuStella".
 * 
 * 3. You may edit the source code to suit your needs, so long as you do not
 * claim the source code belongs to you. VisuStella also does not take
 * responsibility for the plugin if any changes have been made to the plugin's
 * code, nor does VisuStella take responsibility for user-provided custom code
 * used for custom control effects including advanced JavaScript notetags
 * and/or plugin parameters that allow custom JavaScript code.
 * 
 * 4. You may NOT redistribute these plugins nor take code from this plugin to
 * use as your own. These plugins and their code are only to be downloaded from
 * VisuStella.com and other official/approved VisuStella sources. A list of
 * official/approved sources can also be found on VisuStella.com.
 *
 * 5. VisuStella is not responsible for problems found in your game due to
 * unintended usage, incompatibility problems with plugins outside of the
 * VisuStella MZ library, plugin versions that aren't up to date, nor
 * responsible for the proper working of compatibility patches made by any
 * third parties. VisuStella is not responsible for errors caused by any
 * user-provided custom code used for custom control effects including advanced
 * JavaScript notetags and/or plugin parameters that allow JavaScript code.
 *
 * 6. If a compatibility patch needs to be made through a third party that is
 * unaffiliated with VisuStella that involves using code from the VisuStella MZ
 * library, contact must be made with a member from VisuStella and have it
 * approved. The patch would be placed on VisuStella.com as a free download
 * to the public. Such patches cannot be sold for monetary gain, including
 * commissions, crowdfunding, and/or donations.
 * 
 * 7. If this VisuStella MZ plugin is a paid product, all project team members
 * must purchase their own individual copies of the paid product if they are to
 * use it. Usage includes working on related game mechanics, managing related
 * code, and/or using related Plugin Commands and features. Redistribution of
 * the plugin and/or its code to other members of the team is NOT allowed
 * unless they own the plugin itself as that conflicts with Article 4.
 * 
 * 8. Any extensions and/or addendums made to this plugin's Terms of Use can be
 * found on VisuStella.com and must be followed.
 *
 * ============================================================================
 * Credits
 * ============================================================================
 * 
 * If you are using this plugin, credit the following people in your game:
 * 
 * Team VisuStella
 * * Arisu
 * * Irina
 * * Olivia
 * * Yanfly
 *
 * ============================================================================
 * Changelog
 * ============================================================================
 * 
 * Version 1.09: September 14, 2026
 * * Documentation Update!
 * ** Removed section: Cannot Go Under 100%
 * ** Updated Notetag: <Zoom: x%>
 * *** Removed "Cannot Go Under 100%"
 * ** Updated Plugin Command: Zoom: Change Zoom
 * *** Removed "Cannot go under 1.0!"
 * ** Updated Plugin Parameter: Default Zoom
 * *** Removed "Cannot Go Under 100%"
 * * Feature Update!
 * ** Zooming can now occur beneath 100%. Yes, 50% zooms are now possible.
 *    Update made by Arisu.
 * 
 * Version 1.08: December 15, 2025
 * * Bug Fix!
 * ** Fixed a bug where upon loading a saved game, any scrolling done by the
 *    "Scroll" event would be lost. This fix only applies to new saves made
 *    after the fix. Fix made by Arisu.
 * ** Fixed a bug where upon using "Change Parallax" to adjust loop speeds and
 *    then zooming in would cause the parallax to jump an unpredictable amount.
 *    Fix made by Arisu.
 * * Documentation Update!
 * ** Help file updated for new features.
 * * New Feature!
 * ** New Plugin Parameter added by Arisu: 
 * *** Plugin Parameters > Compatibility > Zoom Round Up?
 * **** While zooming, change the rounding effect to round up or round down?
 * **** Depending on the artistic style your game is going for, you may prefer
 *      for sprite positions to round up or round down.
 * 
 * Version 1.07: December 19, 2024
 * * Compatibility Update!
 * ** Added better compatibility with outside plugins when doing battle
 *    transitions. Camera will automatically focus the player if the 
 *    "Adapt Battle Encounter Ani" is enabled.
 * ** Added better compatibility with VisuMZ's Event Title Scene plugin.
 * 
 * Version 1.06: October 17, 2024
 * * Compatibility Update!
 * ** Added better compatibility with Visual Parallaxes when using plugin
 *    commands to focus scroll.
 * 
 * Version 1.05: July 18, 2024
 * * Compatibility Update!
 * ** Plugin now works better with Movement Core's smooth scroll.
 * 
 * Version 1.04: April 18, 2024
 * * Documentation Update!
 * ** Help file updated for new features.
 * * New Features!
 * ** New Plugin Parameter added by Arisu:
 * *** Plugin Parameters > Compatibility > Map Lock Adjust
 * **** Adjusts the Map Lock effect to the map's display position when exiting
 *      menus.
 * **** For VisuMZ_4_VisualParallaxes.
 * **** Best left false unless you know what you're doing.
 * 
 * Version 1.03: March 14, 2024
 * * Documentation Update!
 * ** Help file updated for new features.
 * ** Added a new section called "Caution":
 * *** When using non-whole odd numbers like 1.3, 1.5, and 1.7, the likelihood
 *     of there being a "screen tearing" effect for the tilemap or for sprites
 *     is greatly increased. This can be avoided by having sprites with a
 *     pixel-worth of buffering space or by just simply avoiding to use
 *     non-whole odd numbers altogether.
 * * New Features!
 * ** New Plugin Parameter added by Irina:
 * *** Plugin Parameters > Force Pixelated Map
 * **** Force the map's tilesets to be rendered in pixelated form regardless of
 *      what other plugins may do.
 * **** This is primarily for pixel art games that would look better with more
 *      pixelated tiles when zoomed in.
 * 
 * Version 1.02: July 13, 2023
 * * Optimization Update!
 * ** Plugin should run more optimized.
 * 
 * Version 1.01: March 16, 2023
 * * Compatibility Update
 * ** Better camera zoom with VisuStella MZ Movement Effect's Smooth Scrolling
 *    when this plugin's 'Adapt Battle Encounter Ani' setting is turned off.
 * 
 * Version 1.00 Official Release Date: November 2, 2022
 * * Finished Plugin!
 *
 * ============================================================================
 * End of Helpfile
 * ============================================================================
 *
 * @ --------------------------------------------------------------------------
 *
 * @command Separator_Begin
 * @text -
 * @desc -
 *
 * @ --------------------------------------------------------------------------
 *
 * @command CameraFocusPlayer
 * @text Camera: Focus Player
 * @desc Puts the camera focus on the player character.
 *
 * @arg Duration:num
 * @text Duration
 * @type number
 * @min 1
 * @desc How many frames should it take to finish focus?
 * 60 frames = 1 second.
 * @default 60
 *
 * @arg EasingType:str
 * @text Easing Type
 * @type combo
 * @option Linear
 * @option InSine
 * @option OutSine
 * @option InOutSine
 * @option InQuad
 * @option OutQuad
 * @option InOutQuad
 * @option InCubic
 * @option OutCubic
 * @option InOutCubic
 * @option InQuart
 * @option OutQuart
 * @option InOutQuart
 * @option InQuint
 * @option OutQuint
 * @option InOutQuint
 * @option InExpo
 * @option OutExpo
 * @option InOutExpo
 * @option InCirc
 * @option OutCirc
 * @option InOutCirc
 * @option InBack
 * @option OutBack
 * @option InOutBack
 * @option InElastic
 * @option OutElastic
 * @option InOutElastic
 * @option InBounce
 * @option OutBounce
 * @option InOutBounce
 * @desc Select which easing type you wish to apply.
 * Requires VisuMZ_0_CoreEngine!
 * @default InOutSine
 *
 * @ --------------------------------------------------------------------------
 *
 * @command CameraFocusTargetEvent
 * @text Camera: Focus Target Event
 * @desc Puts the camera focus on target event.
 *
 * @arg EventID:eval
 * @text Event ID
 * @desc Insert the ID of the event to focus on.
 * Use 0 for this event. You may use JavaScript code.
 * @default 0
 *
 * @arg Duration:num
 * @text Duration
 * @type number
 * @min 1
 * @desc How many frames should it take to finish focus?
 * 60 frames = 1 second.
 * @default 60
 *
 * @arg EasingType:str
 * @text Easing Type
 * @type combo
 * @option Linear
 * @option InSine
 * @option OutSine
 * @option InOutSine
 * @option InQuad
 * @option OutQuad
 * @option InOutQuad
 * @option InCubic
 * @option OutCubic
 * @option InOutCubic
 * @option InQuart
 * @option OutQuart
 * @option InOutQuart
 * @option InQuint
 * @option OutQuint
 * @option InOutQuint
 * @option InExpo
 * @option OutExpo
 * @option InOutExpo
 * @option InCirc
 * @option OutCirc
 * @option InOutCirc
 * @option InBack
 * @option OutBack
 * @option InOutBack
 * @option InElastic
 * @option OutElastic
 * @option InOutElastic
 * @option InBounce
 * @option OutBounce
 * @option InOutBounce
 * @desc Select which easing type you wish to apply.
 * Requires VisuMZ_0_CoreEngine!
 * @default InOutSine
 *
 * @ --------------------------------------------------------------------------
 *
 * @command CameraFocusTargetTile
 * @text Camera: Focus Target Tile
 * @desc Puts the camera focus on target map tile.
 *
 * @arg MapX:eval
 * @text Map Tile X
 * @desc What is the X coordinate of the target map tile?
 * You may use JavaScript code.
 * @default 0
 *
 * @arg MapY:eval
 * @text Map Tile Y
 * @desc What is the Y coordinate of the target map tile?
 * You may use JavaScript code.
 * @default 0
 *
 * @arg Duration:num
 * @text Duration
 * @type number
 * @min 1
 * @desc How many frames should it take to finish focus?
 * 60 frames = 1 second.
 * @default 60
 *
 * @arg EasingType:str
 * @text Easing Type
 * @type combo
 * @option Linear
 * @option InSine
 * @option OutSine
 * @option InOutSine
 * @option InQuad
 * @option OutQuad
 * @option InOutQuad
 * @option InCubic
 * @option OutCubic
 * @option InOutCubic
 * @option InQuart
 * @option OutQuart
 * @option InOutQuart
 * @option InQuint
 * @option OutQuint
 * @option InOutQuint
 * @option InExpo
 * @option OutExpo
 * @option InOutExpo
 * @option InCirc
 * @option OutCirc
 * @option InOutCirc
 * @option InBack
 * @option OutBack
 * @option InOutBack
 * @option InElastic
 * @option OutElastic
 * @option InOutElastic
 * @option InBounce
 * @option OutBounce
 * @option InOutBounce
 * @desc Select which easing type you wish to apply.
 * Requires VisuMZ_0_CoreEngine!
 * @default InOutSine
 *
 * @ --------------------------------------------------------------------------
 *
 * @command CameraFocusWait
 * @text Camera: Wait for Focus
 * @desc Waits for camera focus to finish changing before continuing.
 *
 * @ --------------------------------------------------------------------------
 *
 * @command Separator_Zoom
 * @text -
 * @desc -
 *
 * @ --------------------------------------------------------------------------
 *
 * @command ZoomChange
 * @text Zoom: Change Zoom
 * @desc Change the current zoom amount.
 *
 * @arg TargetScale:num
 * @text Target Zoom Scale
 * @desc What is the target zoom scale?
 * 1.0 = 100%; 1.5 = 150%; 2.0 = 200%;
 * @default 1.0
 *
 * @arg Duration:num
 * @text Duration
 * @type number
 * @min 1
 * @desc How many frames should it take to finish zooming?
 * 60 frames = 1 second.
 * @default 60
 *
 * @arg EasingType:str
 * @text Easing Type
 * @type combo
 * @option Linear
 * @option InSine
 * @option OutSine
 * @option InOutSine
 * @option InQuad
 * @option OutQuad
 * @option InOutQuad
 * @option InCubic
 * @option OutCubic
 * @option InOutCubic
 * @option InQuart
 * @option OutQuart
 * @option InOutQuart
 * @option InQuint
 * @option OutQuint
 * @option InOutQuint
 * @option InExpo
 * @option OutExpo
 * @option InOutExpo
 * @option InCirc
 * @option OutCirc
 * @option InOutCirc
 * @option InBack
 * @option OutBack
 * @option InOutBack
 * @option InElastic
 * @option OutElastic
 * @option InOutElastic
 * @option InBounce
 * @option OutBounce
 * @option InOutBounce
 * @desc Select which easing type you wish to apply.
 * Requires VisuMZ_0_CoreEngine!
 * @default InOutSine
 *
 * @ --------------------------------------------------------------------------
 *
 * @command ZoomWait
 * @text Zoom: Wait for Zoom
 * @desc Waits for zoom to finish changing before continuing.
 *
 * @ --------------------------------------------------------------------------
 *
 * @command Separator_End
 * @text -
 * @desc -
 *
 * @ --------------------------------------------------------------------------
 *
 * @ ==========================================================================
 * @ Plugin Parameters
 * @ ==========================================================================
 *
 * @param BreakHead
 * @text --------------------------
 * @default ----------------------------------
 *
 * @param MapCameraZoom
 * @default Plugin Parameters
 *
 * @param ATTENTION
 * @default READ THE HELP FILE
 *
 * @param BreakSettings
 * @text --------------------------
 * @default ----------------------------------
 *
 * @param DefaultZoom:num
 * @text Default Zoom
 * @desc What is the default zoom value?
 * 1.0 = 100%; 1.5 = 150%; 2.0 = 200%;
 * @default 1.0
 *
 * @param AdaptBattleEncZoom:eval
 * @text Adapt Battle Encounter Ani
 * @parent Animation
 * @type boolean
 * @on Adapt
 * @off Unchanged
 * @desc Adapt the battle encounter zoom effect?
 * Occurs when entering battle from the map.
 * @default true
 *
 * @param ForcePixelatedMap:eval
 * @text Force Pixelated Map
 * @parent Animation
 * @type boolean
 * @on Force
 * @off Don't Force
 * @desc Force the map's tilesets to be rendered in pixelated form
 * regardless of what other plugins may do.
 * @default false
 * 
 * @param Compatibility
 * @text Compatability Parameters
 *
 * @param VisualParallaxAdjust:eval
 * @text Map Lock Adjust
 * @parent Compatibility
 * @type boolean
 * @on Adjust
 * @off Don't Adjust
 * @desc Adjusts the Map Lock effect to the map's display position
 * when exiting menus. For VisuMZ_4_VisualParallaxes.
 * @default false
 *
 * @param ZoomRounding:eval
 * @text Zoom Round Up?
 * @parent Compatibility
 * @type boolean
 * @on Round Up
 * @off Round Down
 * @desc While zooming, change the rounding effect to round up or
 * round down?
 * @default false
 *
 * @param BreakEnd1
 * @text --------------------------
 * @default ----------------------------------
 *
 * @param End Of
 * @default Plugin Parameters
 *
 * @param BreakEnd2
 * @text --------------------------
 * @default ----------------------------------
 *
 */
//=============================================================================

const _0x3479b1=_0x5e00;function _0x5e00(_0x4c3a4d,_0xca5ca2){const _0x469b7c=_0x469b();return _0x5e00=function(_0x5e009f,_0x3b4c65){_0x5e009f=_0x5e009f-0x14c;let _0x54ae23=_0x469b7c[_0x5e009f];return _0x54ae23;},_0x5e00(_0x4c3a4d,_0xca5ca2);}(function(_0x179015,_0x352170){const _0xe22c44=_0x5e00,_0x342c8e=_0x179015();while(!![]){try{const _0x4049d8=parseInt(_0xe22c44(0x16b))/0x1*(parseInt(_0xe22c44(0x207))/0x2)+parseInt(_0xe22c44(0x1c1))/0x3+parseInt(_0xe22c44(0x156))/0x4+parseInt(_0xe22c44(0x1a7))/0x5+-parseInt(_0xe22c44(0x233))/0x6*(-parseInt(_0xe22c44(0x223))/0x7)+parseInt(_0xe22c44(0x18d))/0x8+-parseInt(_0xe22c44(0x14d))/0x9*(parseInt(_0xe22c44(0x1ac))/0xa);if(_0x4049d8===_0x352170)break;else _0x342c8e['push'](_0x342c8e['shift']());}catch(_0x2b7210){_0x342c8e['push'](_0x342c8e['shift']());}}}(_0x469b,0x3221a));var label=_0x3479b1(0x152),tier=tier||0x0,dependencies=[],pluginData=$plugins[_0x3479b1(0x1b6)](function(_0x21522f){const _0x4aff28=_0x3479b1;return _0x21522f[_0x4aff28(0x1c7)]&&_0x21522f['description'][_0x4aff28(0x168)]('['+label+']');})[0x0];VisuMZ[label][_0x3479b1(0x185)]=VisuMZ[label][_0x3479b1(0x185)]||{},VisuMZ[_0x3479b1(0x159)]=function(_0x2ca371,_0x814863){const _0x44364a=_0x3479b1;for(const _0x16fe0c in _0x814863){if(_0x16fe0c['match'](/(.*):(.*)/i)){const _0x2a7892=String(RegExp['$1']),_0x456779=String(RegExp['$2'])[_0x44364a(0x203)]()[_0x44364a(0x150)]();let _0x2abca0,_0x4e626f,_0x28b786;switch(_0x456779){case _0x44364a(0x155):_0x2abca0=_0x814863[_0x16fe0c]!==''?Number(_0x814863[_0x16fe0c]):0x0;break;case _0x44364a(0x1fe):_0x4e626f=_0x814863[_0x16fe0c]!==''?JSON['parse'](_0x814863[_0x16fe0c]):[],_0x2abca0=_0x4e626f['map'](_0x56cb06=>Number(_0x56cb06));break;case _0x44364a(0x1be):_0x2abca0=_0x814863[_0x16fe0c]!==''?eval(_0x814863[_0x16fe0c]):null;break;case _0x44364a(0x15c):_0x4e626f=_0x814863[_0x16fe0c]!==''?JSON[_0x44364a(0x19f)](_0x814863[_0x16fe0c]):[],_0x2abca0=_0x4e626f[_0x44364a(0x1f1)](_0x565d19=>eval(_0x565d19));break;case _0x44364a(0x197):_0x2abca0=_0x814863[_0x16fe0c]!==''?JSON[_0x44364a(0x19f)](_0x814863[_0x16fe0c]):'';break;case _0x44364a(0x1db):_0x4e626f=_0x814863[_0x16fe0c]!==''?JSON[_0x44364a(0x19f)](_0x814863[_0x16fe0c]):[],_0x2abca0=_0x4e626f[_0x44364a(0x1f1)](_0x25338f=>JSON[_0x44364a(0x19f)](_0x25338f));break;case _0x44364a(0x187):_0x2abca0=_0x814863[_0x16fe0c]!==''?new Function(JSON[_0x44364a(0x19f)](_0x814863[_0x16fe0c])):new Function('return\x200');break;case _0x44364a(0x18e):_0x4e626f=_0x814863[_0x16fe0c]!==''?JSON[_0x44364a(0x19f)](_0x814863[_0x16fe0c]):[],_0x2abca0=_0x4e626f[_0x44364a(0x1f1)](_0x414dc2=>new Function(JSON[_0x44364a(0x19f)](_0x414dc2)));break;case _0x44364a(0x20f):_0x2abca0=_0x814863[_0x16fe0c]!==''?String(_0x814863[_0x16fe0c]):'';break;case _0x44364a(0x20c):_0x4e626f=_0x814863[_0x16fe0c]!==''?JSON[_0x44364a(0x19f)](_0x814863[_0x16fe0c]):[],_0x2abca0=_0x4e626f['map'](_0x9e8d60=>String(_0x9e8d60));break;case'STRUCT':_0x28b786=_0x814863[_0x16fe0c]!==''?JSON[_0x44364a(0x19f)](_0x814863[_0x16fe0c]):{},_0x2abca0=VisuMZ[_0x44364a(0x159)]({},_0x28b786);break;case _0x44364a(0x1e4):_0x4e626f=_0x814863[_0x16fe0c]!==''?JSON['parse'](_0x814863[_0x16fe0c]):[],_0x2abca0=_0x4e626f['map'](_0x59eea1=>VisuMZ['ConvertParams']({},JSON[_0x44364a(0x19f)](_0x59eea1)));break;default:continue;}_0x2ca371[_0x2a7892]=_0x2abca0;}}return _0x2ca371;},(_0x44ed60=>{const _0x1adab3=_0x3479b1,_0x107acd=_0x44ed60[_0x1adab3(0x16c)];for(const _0x58040e of dependencies){if(!Imported[_0x58040e]){alert('%1\x20is\x20missing\x20a\x20required\x20plugin.\x0aPlease\x20install\x20%2\x20into\x20the\x20Plugin\x20Manager.'[_0x1adab3(0x1ae)](_0x107acd,_0x58040e)),SceneManager[_0x1adab3(0x1a3)]();break;}}const _0x3c8b40=_0x44ed60['description'];if(_0x3c8b40[_0x1adab3(0x1b8)](/\[Version[ ](.*?)\]/i)){const _0x225455=Number(RegExp['$1']);_0x225455!==VisuMZ[label]['version']&&(alert(_0x1adab3(0x211)[_0x1adab3(0x1ae)](_0x107acd,_0x225455)),SceneManager[_0x1adab3(0x1a3)]());}if(_0x3c8b40[_0x1adab3(0x1b8)](/\[Tier[ ](\d+)\]/i)){const _0x34c23a=Number(RegExp['$1']);_0x34c23a<tier?(alert('%1\x20is\x20incorrectly\x20placed\x20on\x20the\x20plugin\x20list.\x0aIt\x20is\x20a\x20Tier\x20%2\x20plugin\x20placed\x20over\x20other\x20Tier\x20%3\x20plugins.\x0aPlease\x20reorder\x20the\x20plugin\x20list\x20from\x20smallest\x20to\x20largest\x20tier\x20numbers.'[_0x1adab3(0x1ae)](_0x107acd,_0x34c23a,tier)),SceneManager[_0x1adab3(0x1a3)]()):tier=Math[_0x1adab3(0x23a)](_0x34c23a,tier);}VisuMZ[_0x1adab3(0x159)](VisuMZ[label]['Settings'],_0x44ed60[_0x1adab3(0x22d)]);})(pluginData),((()=>{const _0x3ff610=_0x3479b1;Utils[_0x3ff610(0x1f2)]<_0x3ff610(0x1de)&&(alert(_0x3ff610(0x1ad)),SceneManager[_0x3ff610(0x1a3)]());})()),PluginManager[_0x3479b1(0x1cd)](pluginData[_0x3479b1(0x16c)],_0x3479b1(0x157),_0x582b80=>{const _0x2b391e=_0x3479b1;if(!SceneManager[_0x2b391e(0x196)]())return;if($gamePlayer[_0x2b391e(0x1ee)]())return;VisuMZ[_0x2b391e(0x159)](_0x582b80,_0x582b80);const _0x3192a3=_0x582b80[_0x2b391e(0x20d)]||0x1,_0x461e7c=_0x582b80[_0x2b391e(0x1a0)]||_0x2b391e(0x22f);$gameScreen[_0x2b391e(0x1f9)](_0x3192a3,_0x461e7c);}),PluginManager[_0x3479b1(0x1cd)](pluginData['name'],_0x3479b1(0x189),_0x2780dc=>{const _0x4e0604=_0x3479b1;if(!SceneManager['isInstanceOfSceneMap']())return;VisuMZ['ConvertParams'](_0x2780dc,_0x2780dc);const _0x50651a=$gameTemp[_0x4e0604(0x1aa)](),_0xbeffeb=_0x2780dc[_0x4e0604(0x15e)]||_0x50651a[_0x4e0604(0x163)](),_0x3fc1ec=$gameMap[_0x4e0604(0x14e)](_0xbeffeb),_0x13638a=_0x2780dc['Duration']||0x1,_0x519b70=_0x2780dc[_0x4e0604(0x1a0)]||_0x4e0604(0x22f);if(!_0x3fc1ec)return;$gameScreen['setMapCameraFocusToEvent'](_0xbeffeb,_0x13638a,_0x519b70);}),PluginManager['registerCommand'](pluginData[_0x3479b1(0x16c)],_0x3479b1(0x18b),_0x21cc68=>{const _0x5bd0d0=_0x3479b1;if(!SceneManager['isInstanceOfSceneMap']())return;VisuMZ[_0x5bd0d0(0x159)](_0x21cc68,_0x21cc68);const _0x4bd46d=_0x21cc68['MapX'][_0x5bd0d0(0x186)](0x0,$gameMap[_0x5bd0d0(0x1ba)]()-0x1),_0x36dcd7=_0x21cc68['MapY']['clamp'](0x0,$gameMap['height']()-0x1),_0xc0445b=_0x21cc68['Duration']||0x1,_0x4562ef=_0x21cc68[_0x5bd0d0(0x1a0)]||_0x5bd0d0(0x22f);$gameScreen[_0x5bd0d0(0x239)](_0x4bd46d,_0x36dcd7,_0xc0445b,_0x4562ef);}),PluginManager[_0x3479b1(0x1cd)](pluginData[_0x3479b1(0x16c)],_0x3479b1(0x164),_0x28aa90=>{const _0xf45130=_0x3479b1;if(!SceneManager[_0xf45130(0x196)]())return;const _0x411d32=$gameTemp[_0xf45130(0x1aa)]();_0x411d32[_0xf45130(0x216)](_0xf45130(0x17c));}),PluginManager[_0x3479b1(0x1cd)](pluginData[_0x3479b1(0x16c)],_0x3479b1(0x1f6),_0x55a810=>{const _0x24268d=_0x3479b1;if(!SceneManager[_0x24268d(0x196)]())return;VisuMZ['ConvertParams'](_0x55a810,_0x55a810);let _0x45e243=_0x55a810[_0x24268d(0x1f3)];_0x45e243<Game_Screen[_0x24268d(0x218)]&&$gameTemp[_0x24268d(0x227)]()&&(alert(_0x24268d(0x1b3)),_0x45e243=Game_Screen[_0x24268d(0x218)]);const _0x59f4e3=_0x55a810['Duration']||0x1,_0x385b5f=_0x55a810['EasingType']||'Linear';$gameScreen[_0x24268d(0x1bc)](_0x45e243,_0x59f4e3,_0x385b5f);}),PluginManager[_0x3479b1(0x1cd)](pluginData[_0x3479b1(0x16c)],_0x3479b1(0x237),_0x5d7950=>{const _0x3c1267=_0x3479b1;if(!SceneManager[_0x3c1267(0x196)]())return;const _0x1e5e38=$gameTemp['getLastPluginCommandInterpreter']();_0x1e5e38[_0x3c1267(0x216)]('mapZoom');}),VisuMZ[_0x3479b1(0x152)]['RegExp']={'AutoZoom':/<(?:ZOOM|AUTO ZOOM|AUTOZOOM):[ ](\d+)([%％])>/i},VisuMZ[_0x3479b1(0x152)][_0x3479b1(0x1af)]=ImageManager['loadCharacter'],ImageManager[_0x3479b1(0x21f)]=function(_0x455212){const _0x5d7a76=_0x3479b1,_0x40abbe=VisuMZ[_0x5d7a76(0x152)]['ImageManager_loadCharacter']['call'](this,_0x455212);return _0x40abbe[_0x5d7a76(0x1e0)]=![],_0x40abbe;},VisuMZ[_0x3479b1(0x152)][_0x3479b1(0x1e2)]=ImageManager[_0x3479b1(0x1df)],ImageManager['loadSystem']=function(_0x8a91cf){const _0x1c5b83=_0x3479b1,_0x58ed89=VisuMZ[_0x1c5b83(0x152)]['ImageManager_loadSystem']['call'](this,_0x8a91cf);if(_0x8a91cf===_0x1c5b83(0x199))_0x58ed89['smooth']=![];return _0x58ed89;},VisuMZ[_0x3479b1(0x152)][_0x3479b1(0x169)]=ImageManager[_0x3479b1(0x1a2)],ImageManager['loadTileset']=function(_0x651f0a){const _0x1f0195=_0x3479b1,_0x69cfe2=VisuMZ[_0x1f0195(0x152)][_0x1f0195(0x169)][_0x1f0195(0x1f5)](this,_0x651f0a);return _0x69cfe2[_0x1f0195(0x1e0)]=![],_0x69cfe2;},SceneManager[_0x3479b1(0x1e3)]=function(){const _0x461f1e=_0x3479b1;return this[_0x461f1e(0x201)]&&this[_0x461f1e(0x201)][_0x461f1e(0x15f)]===Scene_Map;},SceneManager['isInstanceOfSceneMap']=function(){const _0x201c83=_0x3479b1;return this['_scene']&&this[_0x201c83(0x201)]instanceof Scene_Map;},Game_Temp[_0x3479b1(0x1c4)][_0x3479b1(0x235)]=function(_0x4c5969){const _0x5e07ac=_0x3479b1;this[_0x5e07ac(0x1bb)]=_0x4c5969;},Game_Temp[_0x3479b1(0x1c4)][_0x3479b1(0x1aa)]=function(){const _0x548de6=_0x3479b1;return this[_0x548de6(0x1bb)];},VisuMZ[_0x3479b1(0x152)][_0x3479b1(0x228)]=Game_Interpreter[_0x3479b1(0x1c4)][_0x3479b1(0x23b)],Game_Interpreter[_0x3479b1(0x1c4)][_0x3479b1(0x23b)]=function(_0x50b732){const _0x35bfe4=_0x3479b1;return $gameTemp[_0x35bfe4(0x235)](this),VisuMZ[_0x35bfe4(0x152)][_0x35bfe4(0x228)][_0x35bfe4(0x1f5)](this,_0x50b732);},Game_Screen[_0x3479b1(0x218)]=0.01,Game_Screen['DEFAULT_MAP_ZOOM_SCALE']=Math['max'](Game_Screen['MIN_ZOOM'],VisuMZ[_0x3479b1(0x152)][_0x3479b1(0x185)][_0x3479b1(0x1d8)]||0x1),VisuMZ['MapCameraZoom']['Game_Screen_initialize']=Game_Screen[_0x3479b1(0x1c4)][_0x3479b1(0x214)],Game_Screen[_0x3479b1(0x1c4)][_0x3479b1(0x214)]=function(){const _0x5878ab=_0x3479b1;VisuMZ[_0x5878ab(0x152)][_0x5878ab(0x171)][_0x5878ab(0x1f5)](this),this[_0x5878ab(0x208)]();},Game_Screen[_0x3479b1(0x1c4)][_0x3479b1(0x208)]=function(){const _0x57aea8=_0x3479b1;this[_0x57aea8(0x1ca)](),this[_0x57aea8(0x192)]();},Game_Screen[_0x3479b1(0x1c4)][_0x3479b1(0x1ea)]=function(_0x55bc4c){const _0x1cfa75=_0x3479b1,_0xb65899=this[_0x1cfa75(0x1c2)]();$gameMap[_0x1cfa75(0x1ea)](_0xb65899[_0x1cfa75(0x1a9)],_0xb65899[_0x1cfa75(0x1c8)],_0x55bc4c);},VisuMZ[_0x3479b1(0x152)][_0x3479b1(0x170)]=Game_Screen[_0x3479b1(0x1c4)][_0x3479b1(0x225)],Game_Screen['prototype']['updateZoom']=function(){const _0x594fcc=_0x3479b1;VisuMZ[_0x594fcc(0x152)]['Game_Screen_updateZoom'][_0x594fcc(0x1f5)](this),this[_0x594fcc(0x1ce)](),this[_0x594fcc(0x213)](),$gameSystem[_0x594fcc(0x209)]&&$gameMap[_0x594fcc(0x21e)]();},Game_Screen[_0x3479b1(0x1c4)]['setupMapZoomSettings']=function(){const _0x58887b=_0x3479b1;this[_0x58887b(0x22e)]={'scale':Game_Screen['DEFAULT_MAP_ZOOM_SCALE'],'targetScale':Game_Screen['DEFAULT_MAP_ZOOM_SCALE'],'duration':0x0,'wholeDuration':0x0,'easingType':_0x58887b(0x22f)},this[_0x58887b(0x190)]={'scale':0x1,'targetScale':0x1,'duration':0x0,'wholeDuration':0x0,'easingType':_0x58887b(0x22f)};},Game_Screen['prototype']['mapZoomSettings']=function(){const _0x874b73=_0x3479b1;if(this[_0x874b73(0x22e)]===undefined)this[_0x874b73(0x1ca)]();return this[_0x874b73(0x22e)];},Game_Screen[_0x3479b1(0x1c4)]['mapZoomEnterBattleSettings']=function(){const _0x4b77e7=_0x3479b1;if(this[_0x4b77e7(0x190)]===undefined)this[_0x4b77e7(0x1ca)]();return this[_0x4b77e7(0x190)];},Game_Screen[_0x3479b1(0x1c4)][_0x3479b1(0x1bc)]=function(_0x285ece,_0x305f0d,_0x2bf299){const _0x328393=_0x3479b1,_0x14ed1c=this[_0x328393(0x1ef)]();if(_0x14ed1c['targetScale']===_0x285ece)return;_0x14ed1c[_0x328393(0x1d9)]=_0x285ece,_0x14ed1c['duration']=_0x305f0d||0x1,_0x14ed1c[_0x328393(0x161)]=_0x305f0d||0x1,_0x14ed1c[_0x328393(0x1e6)]=_0x2bf299;},VisuMZ[_0x3479b1(0x152)][_0x3479b1(0x14f)]=Game_Screen['prototype']['zoomScale'],Game_Screen['prototype']['zoomScale']=function(){const _0x7e507f=_0x3479b1;let _0x2ec97b=VisuMZ[_0x7e507f(0x152)][_0x7e507f(0x14f)][_0x7e507f(0x1f5)](this);if(!this['allowExtendMapZoom']())return _0x2ec97b;return SceneManager['isInstanceOfSceneMap']()&&(_0x2ec97b*=Math[_0x7e507f(0x23a)](this[_0x7e507f(0x1ef)]()[_0x7e507f(0x1fd)],Game_Screen['MIN_ZOOM']),_0x2ec97b*=Math['max'](this[_0x7e507f(0x1cb)]()[_0x7e507f(0x1fd)],Game_Screen[_0x7e507f(0x218)])),_0x2ec97b;},Game_Screen[_0x3479b1(0x1c4)]['allowExtendMapZoom']=function(){const _0x35fddf=_0x3479b1;if(!SceneManager[_0x35fddf(0x196)]())return![];if($gameTemp[_0x35fddf(0x1e9)])return![];if(Imported[_0x35fddf(0x183)]&&$gameMap[_0x35fddf(0x212)]())return![];return!![];},Game_Screen[_0x3479b1(0x1c4)][_0x3479b1(0x1ce)]=function(){const _0x2b0ea8=_0x3479b1,_0x328fb9=this['mapZoomSettings']();if(_0x328fb9['duration']<=0x0)return;const _0x2b79ad=_0x328fb9[_0x2b0ea8(0x1a8)],_0x2c8d4e=_0x328fb9[_0x2b0ea8(0x161)],_0x4a774d=_0x328fb9[_0x2b0ea8(0x1e6)]||_0x2b0ea8(0x22f),_0x330c2d=_0x328fb9['scale'],_0x447190=_0x328fb9[_0x2b0ea8(0x1d9)];_0x328fb9[_0x2b0ea8(0x1fd)]=VisuMZ[_0x2b0ea8(0x152)][_0x2b0ea8(0x167)](_0x330c2d,_0x447190,_0x2b79ad,_0x2c8d4e,_0x4a774d),this[_0x2b0ea8(0x1ea)](!![]),_0x328fb9[_0x2b0ea8(0x1a8)]--,_0x328fb9[_0x2b0ea8(0x1a8)]<=0x0&&this[_0x2b0ea8(0x217)]();},Game_Screen[_0x3479b1(0x1c4)][_0x3479b1(0x217)]=function(){const _0x50fa23=_0x3479b1,_0x32ab7a=this[_0x50fa23(0x1ef)]();_0x32ab7a[_0x50fa23(0x1fd)]=_0x32ab7a[_0x50fa23(0x1d9)];},VisuMZ[_0x3479b1(0x152)][_0x3479b1(0x167)]=function(_0x442b41,_0x3cc18a,_0x4a3b5a,_0x116252,_0x54d8bb){const _0x14a96e=_0x3479b1,_0x215f27=VisuMZ['ApplyEasing']((_0x116252-_0x4a3b5a)/_0x116252,_0x54d8bb||'Linear'),_0x1a5f48=VisuMZ['ApplyEasing']((_0x116252-_0x4a3b5a+0x1)/_0x116252,_0x54d8bb||_0x14a96e(0x22f)),_0x42eff6=(_0x442b41-_0x3cc18a*_0x215f27)/(0x1-_0x215f27);return _0x42eff6+(_0x3cc18a-_0x42eff6)*_0x1a5f48;};function _0x469b(){const _0x45730b=['note','CameraFocusTargetTile','_waitMode','3209440uYrTRj','ARRAYFUNC','updateScrollSmoothCamera','_mapEnterBattleZoom','parallaxOx','setupMapCameraSettings','updateParallax','setupMapCameraZoomNotetags','ZOOM_ROUND_UP','isInstanceOfSceneMap','JSON','ApplyEasing','IconSet','isNextScene','_destroyInternalTextures','_parallaxX','Game_Map_updateParallax','mod','parse','EasingType','onBeforeSave','loadTileset','exit','scrolledX','Scene_Map_start','ForcePixelatedMap','1548815Llospz','duration','_realX','getLastPluginCommandInterpreter','LINEAR','11893490OcQKNw','Map\x20Camera\x20Zoom\x20requires\x20RPG\x20Maker\x20MZ\x20version\x201.1.0\x20or\x20above.','format','ImageManager_loadCharacter','updateMapZoomPosition','Sprite_AnimationMV_updatePosition','Tilemap_updateTextures','Zoom\x20cannot\x20go\x20under\x20100%.','updateScroll','_createInternalTextures','filter','MAX_GL_TEXTURES','match','meetsVisualParallaxMapScrollLinkRequirements','width','_lastPluginCommandInterpreter','startMapZoom','VisuMZ_2_MovementEffects','EVAL','SCALE_MODES','floor','979392TjAIIQ','mapCameraFocusTarget','setMapCameraFocusToEvent','prototype','Game_System_onAfterLoad','_tilemap','status','_realY','Game_Map_parallaxOy','setupMapZoomSettings','mapZoomEnterBattleSettings','displayX','registerCommand','updateMapZoom','updateMapScrollLinkedCenteredParallax','Game_System_onBeforeSave','isSmoothCameraEnabled','_parallaxLoopX','Game_Player_clearTransferInfo','scrolledY','onAfterLoad','_mapCameraParallaxUpdates','_mapCameraZoomSaveData','DefaultZoom','targetScale','changeParallax','ARRAYJSON','start','currentCamera','1.1.0','loadSystem','smooth','_parallaxY','ImageManager_loadSystem','isSceneMap','ARRAYSTRUCT','Game_Map_screenTileY','easingType','LoadKeys','shouldCenterMapCameraZoom','_doodadEditorMode','centerMapCameraZoom','mapCameraSettings','_internalTextures','mapZoom','isMapCameraFocusTarget','mapZoomSettings','tileWidth','map','RPGMAKER_VERSION','TargetScale','centerY','call','ZoomChange','_parallaxZero','updateEncounterEffect','setMapCameraFocusToPlayer','Spriteset_Map_update','canSmoothScroll','MovementEffects','scale','ARRAYNUM','updateWaitMode','VisualParallaxAdjust','_scene','_parallaxLoopY','toUpperCase','eventTargetID','AdaptBattleEncZoom','screenTileY','9878MCovNP','setupMapCameraZoom','_mapCameraZoomAfterLoad','updatePosition','Game_Map_parallaxOx','ARRAYSTR','Duration','updateMapCameraCenteredParallax','STR','update','%1\x27s\x20version\x20does\x20not\x20match\x20plugin\x27s.\x20Please\x20update\x20it\x20in\x20the\x20Plugin\x20Manager.','isFurnitureSystemMode','updateMapCameraFocus','initialize','eventFocus','setWaitMode','onUpdateMapZoomEnd','MIN_ZOOM','roundX','setDisplayPosMapCameraZoom','displayY','_mapCameraBufferParallaxX','xScrollLinkedOffset','onAfterLoadMapCameraZoom','loadCharacter','Renderer','Game_Event_update','updateMapCameraFocusSmooth','1264683OkRcgT','RegExp','updateZoom','isInAirship','isPlaytest','Game_Interpreter_PluginCommand','Scene_Map_updateEncounterEffect','AutoZoom','tileFocus','_displayY','parameters','_mapZoomSettings','Linear','BaseRenderTexture','resize','isPreviousScene','6AYbGei','ceil','setLastPluginCommandInterpreter','canvasToMapY','ZoomWait','Game_Map_setup','setMapCameraFocusToTile','max','command357','tileCoordinates','MAP_ZOOM_ENTER_BATTLE_ADAPT','9cPbbOJ','event','Game_Screen_zoomScale','trim','Game_Interpreter_updateWaitMode','MapCameraZoom','onUpdateMapCameraFocusEnd','setup','NUM','449616ysCiEu','CameraFocusPlayer','_mapCameraSettings','ConvertParams','updateTextures','yScrollLinkedOffset','ARRAYEVAL','_parallax','EventID','constructor','Game_System_isSmoothCameraEnabled','wholeDuration','scaleMode','eventId','CameraFocusWait','height','isLoopVertical','applyEasing','includes','ImageManager_loadTileset','isChangingMapCameraFocusTargets','13jNqdhD','name','_visualParallaxSettings','_mapZoomScaleMode','VisuMZ_4_VisualParallaxes','Game_Screen_updateZoom','Game_Screen_initialize','parallaxOy','zoomScale','tileHeight','_mapZoomEnterBattle','_displayX','screenTileX','Game_Map_changeParallax','NEAREST','parent','centerX','mapCameraFocus','setCurrentCameraFocusTile','Game_Player_updateScroll','roundY','Game_Map_screenTileX','_mapCameraBufferParallaxY','setZoom','VisuMZ_2_FurnitureSystem','Game_Screen_setZoom','Settings','clamp','FUNC','playerFocus','CameraFocusTargetEvent'];_0x469b=function(){return _0x45730b;};return _0x469b();}!VisuMZ['ApplyEasing']&&(VisuMZ[_0x3479b1(0x198)]=function(_0x289aa2,_0x175e9a){return _0x289aa2;});;Game_Screen['prototype']['setupMapCameraSettings']=function(){const _0x540943=_0x3479b1;this[_0x540943(0x158)]={'playerFocus':!![],'eventFocus':![],'eventTargetID':0x0,'tileFocus':![],'tileCoordinates':{'_realX':0x0,'_realY':0x0},'duration':0x0,'wholeDuration':0x0,'easingType':_0x540943(0x22f),'currentCamera':{'_realX':0x0,'_realY':0x0}};},Game_Screen['prototype'][_0x3479b1(0x1eb)]=function(){const _0x26cd51=_0x3479b1;if(this[_0x26cd51(0x158)]===undefined)this[_0x26cd51(0x192)]();return this[_0x26cd51(0x158)];},Game_Screen['prototype'][_0x3479b1(0x1c2)]=function(_0x44b44f){const _0x3f7c32=_0x3479b1,_0x4eec4a=this['mapCameraSettings']();if(!_0x44b44f&&_0x4eec4a[_0x3f7c32(0x1a8)]>0x0)return _0x4eec4a[_0x3f7c32(0x1dd)];else{if(_0x4eec4a[_0x3f7c32(0x188)])return $gamePlayer;else{if(_0x4eec4a[_0x3f7c32(0x215)])return $gameMap['event'](_0x4eec4a[_0x3f7c32(0x204)])||$gamePlayer;else{if(_0x4eec4a[_0x3f7c32(0x22b)])return _0x4eec4a['tileCoordinates'];}}}return $gamePlayer;},Game_Screen[_0x3479b1(0x1c4)][_0x3479b1(0x16a)]=function(){const _0x5f58ef=_0x3479b1;return this[_0x5f58ef(0x1c2)]()===this[_0x5f58ef(0x1eb)]()[_0x5f58ef(0x1dd)];},Game_Screen[_0x3479b1(0x1c4)][_0x3479b1(0x17d)]=function(_0x1961b2,_0x2d7dae){const _0x4a9e8e=_0x3479b1,_0x26e816=this['mapCameraSettings'](),_0x470717=this[_0x4a9e8e(0x1c2)]();_0x26e816[_0x4a9e8e(0x1dd)][_0x4a9e8e(0x1a9)]=_0x470717[_0x4a9e8e(0x1a9)],_0x26e816[_0x4a9e8e(0x1dd)]['_realY']=_0x470717[_0x4a9e8e(0x1c8)],_0x26e816[_0x4a9e8e(0x1a8)]=_0x1961b2||0x1,_0x26e816[_0x4a9e8e(0x161)]=_0x1961b2||0x1,_0x26e816[_0x4a9e8e(0x1e6)]=_0x2d7dae||_0x4a9e8e(0x22f);},Game_Screen['prototype'][_0x3479b1(0x1f9)]=function(_0x5a803a,_0x66e489){const _0x4261b1=_0x3479b1,_0x42fad5=this[_0x4261b1(0x1eb)]();if($gamePlayer['isMapCameraFocusTarget']())return;this[_0x4261b1(0x17d)](_0x5a803a,_0x66e489),_0x42fad5[_0x4261b1(0x188)]=!![],_0x42fad5[_0x4261b1(0x215)]=![],_0x42fad5[_0x4261b1(0x22b)]=![];const _0x153b08=_0x42fad5[_0x4261b1(0x23c)];_0x153b08[_0x4261b1(0x1a9)]=-0x1,_0x153b08[_0x4261b1(0x1c8)]=-0x1;},Game_Screen[_0x3479b1(0x1c4)][_0x3479b1(0x1c3)]=function(_0xd4ecdd,_0x1b516d,_0x1afb2d){const _0x81934f=_0x3479b1,_0x385fdd=$gameMap[_0x81934f(0x14e)](_0xd4ecdd);if(!_0x385fdd)return;const _0x53ff0f=this[_0x81934f(0x1eb)]();if(_0x385fdd[_0x81934f(0x1ee)]())return;this[_0x81934f(0x17d)](_0x1b516d,_0x1afb2d),_0x53ff0f[_0x81934f(0x188)]=![],_0x53ff0f[_0x81934f(0x215)]=!![],_0x53ff0f['tileFocus']=![],_0x53ff0f[_0x81934f(0x204)]=_0xd4ecdd;const _0x18e56a=_0x53ff0f['tileCoordinates'];_0x18e56a[_0x81934f(0x1a9)]=-0x1,_0x18e56a[_0x81934f(0x1c8)]=-0x1;},Game_Screen[_0x3479b1(0x1c4)][_0x3479b1(0x239)]=function(_0x3b5dfd,_0x449980,_0x4d3379,_0x364e9f){const _0x5e1d7c=_0x3479b1,_0x33db6e=this['mapCameraSettings'](),_0x26d046=_0x33db6e[_0x5e1d7c(0x23c)];if(_0x26d046['_realX']===_0x3b5dfd&&_0x26d046[_0x5e1d7c(0x1c8)]===_0x449980)return;this[_0x5e1d7c(0x17d)](_0x4d3379,_0x364e9f),_0x33db6e[_0x5e1d7c(0x188)]=![],_0x33db6e[_0x5e1d7c(0x215)]=![],_0x33db6e[_0x5e1d7c(0x22b)]=!![],_0x33db6e[_0x5e1d7c(0x23c)][_0x5e1d7c(0x1a9)]=_0x3b5dfd,_0x33db6e['tileCoordinates'][_0x5e1d7c(0x1c8)]=_0x449980;},Game_Screen[_0x3479b1(0x1c4)][_0x3479b1(0x213)]=function(){const _0x40fc6a=_0x3479b1,_0x395f53=this[_0x40fc6a(0x1eb)]();if(_0x395f53['duration']<=0x0)return;const _0x1e4c50=_0x395f53[_0x40fc6a(0x1a8)],_0x30605a=_0x395f53['wholeDuration'],_0x1abe2f=_0x395f53[_0x40fc6a(0x1e6)]||_0x40fc6a(0x22f),_0x5e12cb=_0x395f53[_0x40fc6a(0x1dd)],_0x559c96=this[_0x40fc6a(0x1c2)](!![]),_0x28f63e=$gameMap[_0x40fc6a(0x176)],_0x31c5fa=$gameMap[_0x40fc6a(0x22c)];_0x5e12cb[_0x40fc6a(0x1a9)]=VisuMZ['MapCameraZoom'][_0x40fc6a(0x167)](_0x5e12cb['_realX'],_0x559c96[_0x40fc6a(0x1a9)],_0x1e4c50,_0x30605a,_0x1abe2f),_0x5e12cb[_0x40fc6a(0x1c8)]=VisuMZ[_0x40fc6a(0x152)][_0x40fc6a(0x167)](_0x5e12cb[_0x40fc6a(0x1c8)],_0x559c96[_0x40fc6a(0x1c8)],_0x1e4c50,_0x30605a,_0x1abe2f),this[_0x40fc6a(0x1ea)](!![]);if(this[_0x40fc6a(0x222)]()){const _0x5208be=$gameMap[_0x40fc6a(0x176)],_0x3814f6=$gameMap[_0x40fc6a(0x22c)];$gameMap[_0x40fc6a(0x176)]=VisuMZ[_0x40fc6a(0x152)][_0x40fc6a(0x167)](_0x28f63e,_0x5208be,_0x1e4c50,_0x30605a,_0x1abe2f),$gameMap[_0x40fc6a(0x22c)]=VisuMZ[_0x40fc6a(0x152)]['applyEasing'](_0x31c5fa,_0x3814f6,_0x1e4c50,_0x30605a,_0x1abe2f);}_0x395f53[_0x40fc6a(0x1a8)]--,_0x395f53[_0x40fc6a(0x1a8)]<=0x0&&this[_0x40fc6a(0x153)]();},Game_Screen[_0x3479b1(0x1c4)][_0x3479b1(0x222)]=function(){const _0x188d75=_0x3479b1;return![];if(!Imported[_0x188d75(0x1bd)])return![];if(!$gamePlayer[_0x188d75(0x1fb)]())return![];const _0x138729=this['mapCameraSettings'](),_0x1a59e1=_0x138729[_0x188d75(0x1a8)],_0x2c1dc4=_0x138729[_0x188d75(0x161)];return _0x1a59e1>_0x2c1dc4;},Game_Screen[_0x3479b1(0x1c4)]['onUpdateMapCameraFocusEnd']=function(){const _0x251bc8=_0x3479b1,_0x51a892=this[_0x251bc8(0x1eb)](),_0x2a1638=_0x51a892[_0x251bc8(0x1dd)],_0x3cbee0=this[_0x251bc8(0x1c2)](!![]);_0x2a1638[_0x251bc8(0x1a9)]=_0x3cbee0[_0x251bc8(0x1a9)],_0x2a1638[_0x251bc8(0x1c8)]=_0x3cbee0[_0x251bc8(0x1c8)];},Game_Picture['prototype'][_0x3479b1(0x21d)]=function(){const _0x5506de=_0x3479b1,_0x5269b9=$gameMap[_0x5506de(0x1cc)]()*$gameMap[_0x5506de(0x1f0)]();return(this['_x']-_0x5269b9)*$gameScreen[_0x5506de(0x173)]();},Game_Picture[_0x3479b1(0x1c4)][_0x3479b1(0x15b)]=function(){const _0x59be3e=_0x3479b1,_0xd575cc=$gameMap[_0x59be3e(0x21b)]()*$gameMap[_0x59be3e(0x174)]();return(this['_y']-_0xd575cc)*$gameScreen[_0x59be3e(0x173)]();},Game_Map['ZOOM_ROUND_UP']=VisuMZ['MapCameraZoom'][_0x3479b1(0x185)]['ZoomRounding']??![],VisuMZ[_0x3479b1(0x152)][_0x3479b1(0x238)]=Game_Map['prototype'][_0x3479b1(0x154)],Game_Map[_0x3479b1(0x1c4)][_0x3479b1(0x154)]=function(_0xdb830e){const _0x1d0030=_0x3479b1;VisuMZ[_0x1d0030(0x152)]['Game_Map_setup'][_0x1d0030(0x1f5)](this,_0xdb830e),this['setupMapCameraZoomNotetags'](),this[_0x1d0030(0x1d6)]=0x0,this[_0x1d0030(0x21c)]=0x0,this[_0x1d0030(0x181)]=0x0;},Game_Map[_0x3479b1(0x1c4)][_0x3479b1(0x194)]=function(){const _0x3d5449=_0x3479b1,_0xd627ed=VisuMZ[_0x3d5449(0x152)][_0x3d5449(0x224)],_0x3f8731=$dataMap?$dataMap[_0x3d5449(0x18a)]||'':'';if(_0x3f8731[_0x3d5449(0x1b8)](_0xd627ed[_0x3d5449(0x22a)])){let _0x54cf93=Number(RegExp['$1'])*0.01;_0x54cf93<Game_Screen[_0x3d5449(0x218)]&&$gameTemp[_0x3d5449(0x227)]()&&alert('Zoom\x20cannot\x20go\x20under\x20100%.'),_0x54cf93=Math[_0x3d5449(0x23a)](Game_Screen[_0x3d5449(0x218)],_0x54cf93),$gameScreen[_0x3d5449(0x1ef)]()[_0x3d5449(0x1fd)]=_0x54cf93,$gameScreen[_0x3d5449(0x1ef)]()['targetScale']=_0x54cf93,$gameScreen[_0x3d5449(0x1ef)]()[_0x3d5449(0x1a8)]=0x0;}$gameScreen['centerMapCameraZoom']();},Game_Map['prototype'][_0x3479b1(0x1ea)]=function(_0x10e555,_0x5e7acd,_0xa5be92){const _0x29daa6=_0x3479b1;_0x10e555-=$gamePlayer['centerX'](),_0x5e7acd-=$gamePlayer[_0x29daa6(0x1f4)](),_0xa5be92&&this[_0x29daa6(0x21a)](_0x10e555,_0x5e7acd),this['updateMapCameraCenteredParallax'](_0x10e555,_0x5e7acd),this[_0x29daa6(0x1cf)](_0x10e555,_0x5e7acd),$gameSystem[_0x29daa6(0x209)]&&this['onAfterLoadMapCameraZoom']();},Game_Map[_0x3479b1(0x1c4)][_0x3479b1(0x21a)]=function(_0xd493cf,_0xdc660c){const _0x35717f=_0x3479b1,_0x4c9bbc=$gameScreen[_0x35717f(0x173)]();if(this['isLoopHorizontal']())this[_0x35717f(0x176)]=_0xd493cf['mod'](this['width']());else{if(_0x4c9bbc<0x1)this[_0x35717f(0x176)]=_0xd493cf;else{const _0x5cd60c=this[_0x35717f(0x1ba)]()-this[_0x35717f(0x177)]();this[_0x35717f(0x176)]=_0xd493cf[_0x35717f(0x186)](0x0,_0x5cd60c);}}if(this[_0x35717f(0x166)]())this[_0x35717f(0x22c)]=_0xdc660c[_0x35717f(0x19e)](this[_0x35717f(0x165)]());else{if(_0x4c9bbc<0x1)this[_0x35717f(0x22c)]=_0xdc660c;else{const _0xdb45e1=this['height']()-this['screenTileY']();this[_0x35717f(0x22c)]=_0xdc660c[_0x35717f(0x186)](0x0,_0xdb45e1);}}this[_0x35717f(0x19c)]=this['_displayX'],this['_parallaxY']=this[_0x35717f(0x22c)];},VisuMZ['MapCameraZoom'][_0x3479b1(0x1e7)]=[_0x3479b1(0x176),_0x3479b1(0x22c),'_parallaxX',_0x3479b1(0x1e1)],VisuMZ[_0x3479b1(0x152)][_0x3479b1(0x1d0)]=Game_System[_0x3479b1(0x1c4)][_0x3479b1(0x1a1)],Game_System['prototype'][_0x3479b1(0x1a1)]=function(){const _0x39f3bd=_0x3479b1;VisuMZ[_0x39f3bd(0x152)][_0x39f3bd(0x1d0)][_0x39f3bd(0x1f5)](this),this['_mapCameraZoomSaveData']={};const _0x32dbd5=VisuMZ[_0x39f3bd(0x152)][_0x39f3bd(0x1e7)];for(const _0x128a4a of _0x32dbd5){this[_0x39f3bd(0x1d7)][_0x128a4a]=$gameMap[_0x128a4a];}},VisuMZ[_0x3479b1(0x152)]['Game_System_onAfterLoad']=Game_System[_0x3479b1(0x1c4)][_0x3479b1(0x1d5)],Game_System[_0x3479b1(0x1c4)][_0x3479b1(0x1d5)]=function(){const _0x365cd0=_0x3479b1;VisuMZ[_0x365cd0(0x152)][_0x365cd0(0x1c5)][_0x365cd0(0x1f5)](this),this[_0x365cd0(0x209)]=!![];},Game_Map[_0x3479b1(0x1c4)][_0x3479b1(0x21e)]=function(){const _0x3e8c1a=_0x3479b1,_0x2adc39=$gameSystem[_0x3e8c1a(0x1d7)]||{},_0x112c11=VisuMZ[_0x3e8c1a(0x152)][_0x3e8c1a(0x1e7)];for(const _0x4ff636 of _0x112c11){this[_0x4ff636]=_0x2adc39[_0x4ff636];}$gameSystem[_0x3e8c1a(0x1d7)]=undefined,$gameSystem[_0x3e8c1a(0x209)]=![];},VisuMZ[_0x3479b1(0x152)]['Game_Map_changeParallax']=Game_Map[_0x3479b1(0x1c4)][_0x3479b1(0x1da)],Game_Map['prototype'][_0x3479b1(0x1da)]=function(_0x553c7f,_0x28382c,_0x4e179a,_0x36f0fe,_0x2ab78d){const _0x2b035a=_0x3479b1;this['_mapCameraParallaxUpdates']=0x0,this[_0x2b035a(0x21c)]=this[_0x2b035a(0x19c)]||0x0,this['_mapCameraBufferParallaxX']-=this[_0x2b035a(0x176)],this['_mapCameraBufferParallaxY']=this[_0x2b035a(0x1e1)]||0x0,this[_0x2b035a(0x181)]-=this['_displayY'],VisuMZ['MapCameraZoom'][_0x2b035a(0x178)]['call'](this,_0x553c7f,_0x28382c,_0x4e179a,_0x36f0fe,_0x2ab78d);},Game_Map[_0x3479b1(0x1c4)][_0x3479b1(0x20e)]=function(_0x3c5645,_0x3b5ecf){const _0x42f201=_0x3479b1,_0x2463d6=this['_mapCameraParallaxUpdates']||0x0;if(_0x2463d6<=0x0)return;if(this[_0x42f201(0x1d2)]){const _0x286635=this['_parallaxSx']/this[_0x42f201(0x1f0)]()/0x2,_0x484a65=this[_0x42f201(0x21c)]||0x0;this['_parallaxX']+=_0x286635*_0x2463d6+_0x484a65;}if(this[_0x42f201(0x202)]){const _0x586be0=this['_parallaxSy']/this[_0x42f201(0x174)]()/0x2,_0x2aa28e=this[_0x42f201(0x181)]||0x0;this['_parallaxY']+=_0x586be0*_0x2463d6+_0x2aa28e;}},Game_Map['prototype'][_0x3479b1(0x1cf)]=function(_0x5ae93d,_0x53f073){const _0x2b89b9=_0x3479b1;if(this[_0x2b89b9(0x1b9)]()){this[_0x2b89b9(0x16d)]=this[_0x2b89b9(0x16d)]||[];for(const _0x54c288 of this['getVisualParallaxes']()){if(!_0x54c288)continue;_0x54c288[_0x2b89b9(0x1f7)]&&(_0x54c288['_parallaxX']=this['_displayX'],_0x54c288[_0x2b89b9(0x1e1)]=this[_0x2b89b9(0x22c)]);}}},Game_Map['prototype'][_0x3479b1(0x1b9)]=function(_0x1cdde4,_0x8aa6b7){const _0x29f5fa=_0x3479b1;if(!Imported[_0x29f5fa(0x16f)])return![];if(VisuMZ['MapCameraZoom'][_0x29f5fa(0x185)][_0x29f5fa(0x200)])return!![];if($gameScreen[_0x29f5fa(0x1eb)]()[_0x29f5fa(0x1a8)]>0x0)return!![];return![];},VisuMZ[_0x3479b1(0x152)]['Game_Map_updateParallax']=Game_Map[_0x3479b1(0x1c4)][_0x3479b1(0x193)],Game_Map[_0x3479b1(0x1c4)][_0x3479b1(0x193)]=function(){const _0x181159=_0x3479b1;VisuMZ[_0x181159(0x152)][_0x181159(0x19d)][_0x181159(0x1f5)](this),this['_mapCameraParallaxUpdates']=this['_mapCameraParallaxUpdates']||0x0,this[_0x181159(0x1d6)]++;},VisuMZ[_0x3479b1(0x152)][_0x3479b1(0x20b)]=Game_Map[_0x3479b1(0x1c4)][_0x3479b1(0x191)],Game_Map[_0x3479b1(0x1c4)]['parallaxOx']=function(){const _0x58ecf0=_0x3479b1;let _0x1ec12d=VisuMZ[_0x58ecf0(0x152)][_0x58ecf0(0x20b)]['call'](this);return this[_0x58ecf0(0x1f7)]&&(_0x1ec12d=Game_Map[_0x58ecf0(0x195)]?Math[_0x58ecf0(0x234)](_0x1ec12d):Math['floor'](_0x1ec12d)),_0x1ec12d;},VisuMZ[_0x3479b1(0x152)][_0x3479b1(0x1c9)]=Game_Map['prototype'][_0x3479b1(0x172)],Game_Map['prototype'][_0x3479b1(0x172)]=function(){const _0x4e5d5a=_0x3479b1;let _0x418c5d=VisuMZ['MapCameraZoom'][_0x4e5d5a(0x1c9)]['call'](this);return this[_0x4e5d5a(0x1f7)]&&(_0x418c5d=Game_Map[_0x4e5d5a(0x195)]?Math['ceil'](_0x418c5d):Math[_0x4e5d5a(0x1c0)](_0x418c5d)),_0x418c5d;},Game_Map[_0x3479b1(0x1c4)]['canvasToMapX']=function(_0xd066d0){const _0x6d8a83=_0x3479b1,_0x2051fa=this['tileWidth']()*$gameScreen[_0x6d8a83(0x173)](),_0x4ebbb5=this['_displayX']*_0x2051fa,_0x534fb8=Math[_0x6d8a83(0x1c0)]((_0x4ebbb5+_0xd066d0)/_0x2051fa);return this[_0x6d8a83(0x219)](_0x534fb8);},Game_Map['prototype'][_0x3479b1(0x236)]=function(_0x1b0505){const _0x49af78=_0x3479b1,_0x32a276=this['tileHeight']()*$gameScreen['zoomScale'](),_0x4dd6d8=this[_0x49af78(0x22c)]*_0x32a276,_0x4e451e=Math[_0x49af78(0x1c0)]((_0x4dd6d8+_0x1b0505)/_0x32a276);return this[_0x49af78(0x17f)](_0x4e451e);},VisuMZ[_0x3479b1(0x152)][_0x3479b1(0x180)]=Game_Map[_0x3479b1(0x1c4)][_0x3479b1(0x177)],Game_Map['prototype'][_0x3479b1(0x177)]=function(){const _0x27254d=_0x3479b1,_0x3cda25=VisuMZ[_0x27254d(0x152)][_0x27254d(0x180)][_0x27254d(0x1f5)](this);return _0x3cda25/$gameScreen[_0x27254d(0x173)]();},VisuMZ[_0x3479b1(0x152)][_0x3479b1(0x1e5)]=Game_Map['prototype'][_0x3479b1(0x206)],Game_Map[_0x3479b1(0x1c4)][_0x3479b1(0x206)]=function(){const _0x96a49f=_0x3479b1,_0xb92d98=VisuMZ[_0x96a49f(0x152)][_0x96a49f(0x1e5)][_0x96a49f(0x1f5)](this);return _0xb92d98/$gameScreen[_0x96a49f(0x173)]();},Game_CharacterBase[_0x3479b1(0x1c4)][_0x3479b1(0x1ee)]=function(){const _0x1c4baa=_0x3479b1;return $gameScreen[_0x1c4baa(0x1c2)]()===this;},VisuMZ[_0x3479b1(0x152)][_0x3479b1(0x1d3)]=Game_Player[_0x3479b1(0x1c4)]['clearTransferInfo'],Game_Player['prototype']['clearTransferInfo']=function(){const _0xc70eca=_0x3479b1;VisuMZ[_0xc70eca(0x152)]['Game_Player_clearTransferInfo']['call'](this),$gameScreen[_0xc70eca(0x1f9)](0x1,_0xc70eca(0x22f)),$gameScreen[_0xc70eca(0x1ea)]();},VisuMZ[_0x3479b1(0x152)][_0x3479b1(0x17e)]=Game_Player[_0x3479b1(0x1c4)][_0x3479b1(0x1b4)],Game_Player[_0x3479b1(0x1c4)][_0x3479b1(0x1b4)]=function(_0x3bfa29,_0x53e323){const _0x3f3256=_0x3479b1;if(!this[_0x3f3256(0x1ee)]())return;VisuMZ[_0x3f3256(0x152)]['Game_Player_updateScroll'][_0x3f3256(0x1f5)](this,_0x3bfa29,_0x53e323);},Game_Event[_0x3479b1(0x1c4)][_0x3479b1(0x17b)]=function(){const _0x29c595=_0x3479b1;return Game_Player[_0x29c595(0x1c4)][_0x29c595(0x17b)]['call'](this);},Game_Event['prototype'][_0x3479b1(0x1f4)]=function(){const _0x2b6a71=_0x3479b1;return Game_Player[_0x2b6a71(0x1c4)][_0x2b6a71(0x1f4)][_0x2b6a71(0x1f5)](this);},VisuMZ[_0x3479b1(0x152)][_0x3479b1(0x221)]=Game_Event[_0x3479b1(0x1c4)][_0x3479b1(0x210)],Game_Event['prototype'][_0x3479b1(0x210)]=function(){const _0x2b1c11=_0x3479b1,_0xce7f7f=this[_0x2b1c11(0x1a4)](),_0x208bbb=this[_0x2b1c11(0x1d4)]();VisuMZ['MapCameraZoom'][_0x2b1c11(0x221)][_0x2b1c11(0x1f5)](this);if(!this[_0x2b1c11(0x1ee)]())return;this['updateScroll'](_0xce7f7f,_0x208bbb);},Game_Event[_0x3479b1(0x1c4)]['updateScroll']=function(_0x4303d5,_0x528bcd){const _0x11ec86=_0x3479b1;return Game_Player[_0x11ec86(0x1c4)][_0x11ec86(0x1b4)][_0x11ec86(0x1f5)](this,_0x4303d5,_0x528bcd);},Game_Event[_0x3479b1(0x1c4)][_0x3479b1(0x1fb)]=function(){const _0x2db292=_0x3479b1;try{return Game_Player[_0x2db292(0x1c4)][_0x2db292(0x1fb)][_0x2db292(0x1f5)](this);}catch(_0x16c806){return![];}},Game_Event[_0x3479b1(0x1c4)][_0x3479b1(0x18f)]=function(_0x5c7a5b,_0x5227e0){const _0x1541e5=_0x3479b1;try{Game_Player[_0x1541e5(0x1c4)][_0x1541e5(0x18f)][_0x1541e5(0x1f5)](this,_0x5c7a5b,_0x5227e0);}catch(_0x442ebb){VisuMZ[_0x1541e5(0x1fc)][_0x1541e5(0x17e)]['call'](this,_0x5c7a5b,_0x5227e0);}},Game_Event['prototype'][_0x3479b1(0x226)]=function(){return![];},VisuMZ[_0x3479b1(0x152)][_0x3479b1(0x151)]=Game_Interpreter[_0x3479b1(0x1c4)][_0x3479b1(0x1ff)],Game_Interpreter[_0x3479b1(0x1c4)][_0x3479b1(0x1ff)]=function(){const _0x3cf4db=_0x3479b1;if(this['_waitMode']===_0x3cf4db(0x17c)){if($gameScreen[_0x3cf4db(0x1eb)]()[_0x3cf4db(0x1a8)]>0x0)return!![];this[_0x3cf4db(0x18c)]='';}else{if(this[_0x3cf4db(0x18c)]===_0x3cf4db(0x1ed)){if($gameScreen[_0x3cf4db(0x1ef)]()['duration']>0x0)return!![];this[_0x3cf4db(0x18c)]='';}}return VisuMZ[_0x3cf4db(0x152)][_0x3cf4db(0x151)][_0x3cf4db(0x1f5)](this);},Scene_Map[_0x3479b1(0x14c)]=VisuMZ['MapCameraZoom'][_0x3479b1(0x185)][_0x3479b1(0x205)],VisuMZ['MapCameraZoom'][_0x3479b1(0x1a5)]=Scene_Map[_0x3479b1(0x1c4)]['start'],Scene_Map[_0x3479b1(0x1c4)][_0x3479b1(0x1dc)]=function(){const _0x11c578=_0x3479b1;VisuMZ[_0x11c578(0x152)]['Scene_Map_start'][_0x11c578(0x1f5)](this);if(Scene_Map[_0x11c578(0x14c)]){$gameScreen[_0x11c578(0x1cb)]()[_0x11c578(0x1fd)]=0x1;const _0x821b5b=this[_0x11c578(0x1e8)]();$gameScreen[_0x11c578(0x1ea)](_0x821b5b);}},Scene_Map['prototype'][_0x3479b1(0x1e8)]=function(){const _0x1fb43a=_0x3479b1;if(SceneManager[_0x1fb43a(0x232)](Scene_Menu))return![];if(SceneManager['isPreviousScene'](Scene_Boot))return![];return!![];},VisuMZ['MapCameraZoom']['Scene_Map_updateEncounterEffect']=Scene_Map[_0x3479b1(0x1c4)]['updateEncounterEffect'],Scene_Map[_0x3479b1(0x1c4)][_0x3479b1(0x1f8)]=function(){const _0x341cee=_0x3479b1;$gameTemp['_mapZoomEnterBattle']=Scene_Map['MAP_ZOOM_ENTER_BATTLE_ADAPT'],VisuMZ[_0x341cee(0x152)][_0x341cee(0x229)]['call'](this),$gameTemp[_0x341cee(0x175)]=undefined;},VisuMZ[_0x3479b1(0x152)][_0x3479b1(0x184)]=Game_Screen[_0x3479b1(0x1c4)][_0x3479b1(0x182)],Game_Screen[_0x3479b1(0x1c4)]['setZoom']=function(_0x56c4e3,_0x3db7c8,_0x36b52f){const _0x208264=_0x3479b1;$gameTemp[_0x208264(0x175)]?this['setBattleEncounterZoom'](_0x36b52f):VisuMZ[_0x208264(0x152)]['Game_Screen_setZoom'][_0x208264(0x1f5)](this,_0x56c4e3,_0x3db7c8,_0x36b52f);},Game_Screen['prototype']['setBattleEncounterZoom']=function(_0x40df27){const _0x2a4580=_0x3479b1;this[_0x2a4580(0x1cb)]()[_0x2a4580(0x1fd)]=_0x40df27,this[_0x2a4580(0x1ea)]();const _0x2b356f=this[_0x2a4580(0x1c2)]();$gamePlayer['center'](_0x2b356f['x'],_0x2b356f['y']);},VisuMZ[_0x3479b1(0x152)]['Game_System_isSmoothCameraEnabled']=Game_System['prototype']['isSmoothCameraEnabled'],Game_System[_0x3479b1(0x1c4)][_0x3479b1(0x1d1)]=function(){const _0x2a172c=_0x3479b1;if(!Scene_Map[_0x2a172c(0x14c)]&&SceneManager[_0x2a172c(0x19a)](Scene_Battle))return![];return VisuMZ[_0x2a172c(0x152)][_0x2a172c(0x160)][_0x2a172c(0x1f5)](this);},VisuMZ[_0x3479b1(0x152)][_0x3479b1(0x1b1)]=Sprite_AnimationMV[_0x3479b1(0x1c4)][_0x3479b1(0x20a)],Sprite_AnimationMV['prototype']['updatePosition']=function(){const _0x31628e=_0x3479b1;SceneManager['isInstanceOfSceneMap']()&&this['_animation']['position']===0x3?this['updateMapZoomPosition']():VisuMZ['MapCameraZoom'][_0x31628e(0x1b1)][_0x31628e(0x1f5)](this);},Sprite_AnimationMV[_0x3479b1(0x1c4)][_0x3479b1(0x1b0)]=function(){const _0x592ca8=_0x3479b1,_0x2bf0a4=SceneManager['_scene']['_spriteset'],_0xb61e39=$gameScreen['zoomScale'](),_0xb4cf62=0.5/_0xb61e39,_0x375af1=-_0x2bf0a4['x']/_0xb61e39,_0x2a6399=-_0x2bf0a4['y']/_0xb61e39;this['x']=this[_0x592ca8(0x17a)]['width']*_0xb4cf62+_0x375af1,this['y']=this[_0x592ca8(0x17a)][_0x592ca8(0x165)]*_0xb4cf62+_0x2a6399;};(VisuMZ[_0x3479b1(0x152)]['Settings'][_0x3479b1(0x1a6)]??!![])&&(Tilemap[_0x3479b1(0x220)][_0x3479b1(0x1c4)][_0x3479b1(0x1b5)]=function(){const _0x4fb6fd=_0x3479b1;this[_0x4fb6fd(0x19b)]();for(let _0x438bed=0x0;_0x438bed<Tilemap['Layer'][_0x4fb6fd(0x1b7)];_0x438bed++){const _0x32ef7c=new PIXI[(_0x4fb6fd(0x230))]();_0x32ef7c[_0x4fb6fd(0x231)](0x800,0x800),_0x32ef7c[_0x4fb6fd(0x162)]=PIXI[_0x4fb6fd(0x1bf)][_0x4fb6fd(0x179)],this[_0x4fb6fd(0x1ec)]['push'](_0x32ef7c);}});;VisuMZ[_0x3479b1(0x152)][_0x3479b1(0x1b2)]=Tilemap[_0x3479b1(0x220)][_0x3479b1(0x1c4)][_0x3479b1(0x15a)],Tilemap[_0x3479b1(0x220)]['prototype'][_0x3479b1(0x15a)]=function(_0x4b55bc,_0x9febb0){const _0x2e4ee2=_0x3479b1;VisuMZ[_0x2e4ee2(0x152)][_0x2e4ee2(0x1b2)][_0x2e4ee2(0x1f5)](this,_0x4b55bc,_0x9febb0),this['updateScaleMode'](!![]);},Tilemap[_0x3479b1(0x220)]['prototype']['updateScaleMode']=function(_0x53f89f=![]){const _0x4ee265=_0x3479b1;if(!$gameScreen)return;const _0x195e2b=$gameScreen[_0x4ee265(0x173)]()<0x1?PIXI[_0x4ee265(0x1bf)][_0x4ee265(0x1ab)]:PIXI[_0x4ee265(0x1bf)][_0x4ee265(0x179)];if(!_0x53f89f&&this['_mapZoomScaleMode']===_0x195e2b)return;this[_0x4ee265(0x16e)]=_0x195e2b;for(const _0x55dcea of this[_0x4ee265(0x1ec)]){_0x55dcea[_0x4ee265(0x162)]=_0x195e2b,_0x55dcea['update']();}},VisuMZ['MapCameraZoom']['Spriteset_Map_update']=Spriteset_Map[_0x3479b1(0x1c4)]['update'],Spriteset_Map[_0x3479b1(0x1c4)]['update']=function(){const _0x4098e5=_0x3479b1;VisuMZ[_0x4098e5(0x152)][_0x4098e5(0x1fa)][_0x4098e5(0x1f5)](this);const _0x2762fa=$gameScreen[_0x4098e5(0x173)](),_0x4f8e45=Graphics[_0x4098e5(0x1ba)]/_0x2762fa,_0x14bbe4=Graphics[_0x4098e5(0x165)]/_0x2762fa;(this[_0x4098e5(0x1c6)][_0x4098e5(0x1ba)]!==_0x4f8e45||this[_0x4098e5(0x1c6)][_0x4098e5(0x165)]!==_0x14bbe4)&&(this[_0x4098e5(0x1c6)][_0x4098e5(0x1ba)]=_0x4f8e45,this[_0x4098e5(0x1c6)][_0x4098e5(0x165)]=_0x14bbe4,this['_tilemap']['refresh']()),this[_0x4098e5(0x15d)]['move'](0x0,0x0,_0x4f8e45,_0x14bbe4);};