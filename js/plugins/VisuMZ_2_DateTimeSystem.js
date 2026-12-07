//=============================================================================
// VisuStella MZ - Date & Time System
// VisuMZ_2_DateTimeSystem.js
//=============================================================================

var Imported = Imported || {};
Imported.VisuMZ_2_DateTimeSystem = true;

var VisuMZ = VisuMZ || {};
VisuMZ.DateTimeSystem = VisuMZ.DateTimeSystem || {};
VisuMZ.DateTimeSystem.version = 1.07;

//=============================================================================
 /*:
 * @target MZ
 * @plugindesc [RPG Maker MZ] [Tier 2] [Version 1.07] [DateTimeSystem]
 * @author VisuStella
 * @url http://www.yanfly.moe/wiki/Date_and_Time_System_VisuStella_MZ
 * @base VisuMZ_0_CoreEngine
 * @orderAfter VisuMZ_0_CoreEngine
 *
 * @help
 * ============================================================================
 * Introduction
 * ============================================================================
 *
 * Does your game need a time system? This plugin adds time-related mechanics
 * to RPG Maker MZ, allowing you to control either Game Time, governed by your
 * own custom rules, or Real Time, synchronized to the player's PC or device.
 *
 * Features include all (but not limited to) the following:
 * 
 * * Pick between Game Time or Real Time. Game Time uses in-game rules while
 *   real time synchronizes the timer with the player's PC or device.
 * * In Game Time, create custom months, weekdays, and even change up rulings
 *   like how many hours a day there are or minutes in an hour.
 * * Game Time allows for Time Dilation, where you can change how fast a minute
 *   occurs or even slow it down. This can be adjusted midgame even.
 * * Pause and unpause Game Time as you see fit, or even use notetags to halt
 *   the passage of Game Time inside certain maps like building interiors.
 * * Enables usage of real time data, like dates and time. This data can be
 *   utilized in-game for variables, switches, and going as far as tinting the
 *   screen on certain maps based on the time of day.
 * * Variables and switches will be automatically updated and can be used to
 *   save date and time-related information.
 * * Recorded data found in variables and switches are highly useful for
 *   immediate event usage.
 * * Determine the screen tone and/or overlay used depending on what time of
 *   the day it is.
 * * Certain message-related text codes can be used to make quick mention of
 *   what time it is, certain aspects of a date, seasons, and more.
 * * Compatibility with other plugins can enable more features to be used, such
 *   as date and time-related battle encounters, season items for shops, usage
 *   of different tilesets for different dates/times, and more!
 * * Date/Time HUD is added for the map scene to quickly display information to
 *   the player about the date and time.
 * * The HUD is fully customizable and custom images/icons can be used as well
 *   as custom JavaScript code to modify how certain aspects appear in-game.
 * * Parts of the HUD can be disabled for those who may only want a Time system
 *   but not a Date system or vice versa.
 *
 * ============================================================================
 * Requirements
 * ============================================================================
 *
 * This plugin is made for RPG Maker MZ. This will not work in other iterations
 * of RPG Maker.
 *
 * ------ Required Plugin List ------
 *
 * * VisuMZ_0_CoreEngine
 *
 * This plugin requires the above listed plugins to be installed inside your
 * game's Plugin Manager list in order to work. You cannot start your game with
 * this plugin enabled without the listed plugins.
 *
 * ------ Tier 2 ------
 *
 * This plugin is a Tier 2 plugin. Place it under other plugins of lower tier
 * value on your Plugin Manager list (ie: 0, 1, 2, 3, 4, 5). This is to ensure
 * that your plugins will have the best compatibility with the rest of the
 * VisuStella MZ library.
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
 * Tint Screen / Screen Tone
 * 
 * Although this plugin has screen tones for different times of the day, these
 * do NOT conflict with the "Tint Screen" command to adjust screen tones like
 * one may predict. Instead, the ones used in this plugin are a separate tint
 * effect and can, in fact, be stacked on top of each other.
 * 
 * Keep in mind that if you are using VisuMZ_2_LightingEffects, the screen
 * tones added by this plugin won't take effect in favor of the overlay system
 * to better work with the Lighting Effects system.
 *
 * ---
 *
 * ============================================================================
 * Extra Features
 * ============================================================================
 *
 * There are some extra features found if other VisuStella MZ plugins are found
 * present in the Plugin Manager list.
 *
 * ---
 * 
 * VisuMZ_1_BattleCore
 * 
 * If you have VisuStella MZ's Battle Core installed, you will gain access to
 * a few of the new comment tags available to Troops. These comment tags allow
 * you to setup which troops that appear based on certain Date and/or Time
 * conditions.
 * 
 * For example, if you want some enemies that only appear during the day time,
 * you can use the <Encounter Cycles: Dawn, Day> comment tag. If you want them
 * to appear at night, <Encounter Cycles: Dusk, Night> will work.
 * 
 * For another example, we can make some enemies that appear only during
 * specific seasons like <Encounter Season: Winter>. Other setups can be more
 * numerically involved like during specific months, hours, weekdays, etc.
 * 
 * Keep in mind that if you are using these conditions, all other conditions
 * need to be met for those Troops, such as which regions they're supposed to
 * appear in on the map or any other plugin related conditions like for the
 * VisuStella MZ Conditional Random Encounters plugin.
 * 
 * Battlebacks will need to do the same though the notetag for this will be
 * placed on the map notebox itself and for seasonal changes only.
 * 
 * ---
 * 
 * VisuMZ_1_EventsMoveCore
 * 
 * If you have VisuStella MZ's Events & Movement Core installed, you will gain
 * access to allowing certain tilesets to swap to another upon loading the map.
 * Inside the base tileset's notebox, you can insert <Winter Swap To: 7> and it
 * will exchange itself to tileset 7 if the season happens to be winter.
 * 
 * The effect does not end there, it will perform another check, but this time,
 * on the new tileset the map was changed to. There, it can optionally perform
 * another check like <Night Swap To: 8> if desired.
 * 
 * Priority will be given to seasons first, then  the day cycles (dawn, day,
 * dusk, night). This way, you can ensure that the tileset you're using matches
 * the conditions of the season or time of day if so desired.
 * 
 * If time changes into a new season or day cycle while on the map, there won't
 * be any changes made immediately. Instead, the player must exit and reenter
 * the map for the changes to be seen. This is to prevent any awkward changes
 * and transitions that may occur otherwise. The same applies to battlebacks.
 * 
 * ---
 * 
 * VisuMZ_1_ItemsEquipsCore
 * 
 * If you have VisuStella MZ's Items & Equips Core installed, you will gain
 * access to new notetags that govern if some items, weapons, or armors can
 * appear in shops during specific times or dates. This can make way for the
 * idea of seasonal items and the like where certain holiday cookies are
 * available during the winter and cool drinks are available during summers.
 * 
 * Additionally, you can have price changes depending on seasons and times.
 * Is it almost time for the bakery to close, make the items cheaper around
 * then. What about the holiday season? Make them cheaper again. Make your
 * players feel the discount frenzy.
 * 
 * ---
 *
 * VisuMZ_1_MessageCore
 *
 * If you have VisuStella MZ's Message Core installed, you can access the new
 * text codes added through this plugin to quickly display times and dates. A
 * few of these text codes are also used to display seasons, weekdays, parts of
 * the day cycle, and more. This can be used with both Game Time and Real Time
 * vocabularies.
 *
 * ---
 * 
 * VisuMZ_1_SkillsStatesCore
 * 
 * Installing VisuStella MZ's Skills & States Core gives you access to several
 * special notetags that allow you to take advantage of the Date & Time System.
 * 
 * Some of these notetags make it so that some skills can only be used during
 * specific seasons or times of the day. For example, the skill "Moon Beam" can
 * only be used during the Night hours. Other things like "Summer Heat" can
 * only be used during the Summer months.
 * 
 * Other notetags involve changing up how much certain skills cost for MP, HP,
 * TP, and more. A skill like "Icicle Rain" might cost 200% less MP during the
 * Summer months while "Solarbeam" might cost 50% less MP during Day hours.
 * 
 * Damage can also be affected by dates and times. Skills like "Vine Whip" can
 * deal more damage during Spring months and skills like "Nocturnal Healing"
 * might yield less HP recovery during non-Night hours.
 * 
 * State turns can also benefit from these effects. A "Sleep" state might last
 * a couple of more turns during the Night hours while "Burn" wouldn't last as
 * long during Winter months.
 * 
 * ---
 * 
 * VisuMZ_1_SaveCore
 * 
 * Those using the VisuStella MZ Save Core plugin can gain access to another
 * feature when used together with this plugin. If the player loads a save file
 * then the game will record the time difference upon loading in minutes onto a
 * variable. This means that you can detect how long the player has been away
 * from the game offline and use that as a game mechanic.
 * 
 * In order for this mechanic to work, the Save Core must be implemented, save
 * the game (with this plugin installed), and then load it. If a save was made
 * before this plugin is installed, loading the old save file won't give out a
 * time difference. This is not an error as it is moreso a condition has not
 * been first met.
 * 
 * This uses Real Time and is based off the player's PC date and time settings.
 * For what it's worth, it's possible for the player to "cheat" using time
 * travel shenanigans, but just keep in mind that if a player travels backwards
 * in time, the variable's value will be negative. Use that information however
 * you want.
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
 * VisuMZ_2_LightingEffects
 * 
 * If you have using VisuStella MZ's Lighting Effects plugin, tints/tones will
 * not be used, but instead, overlay values will be. This is so that the
 * overlay can utilize the lighting system in play. Do not be surprised if any
 * changes to this plugin's tone-related Plugin Parameters do nothing as long
 * as Lighting Effects is enabled.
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
 * === Time-Type-Related Notetags ===
 * 
 * ---
 * 
 * <Time System: None>
 * <Time System: Game>
 * <Time System: Real>
 * 
 * - Used for: Map Notetags
 * - Insert one of these notetags into your map's notebox and it will change
 *   the time type to the desired type.
 * - If this notetag is not used, use the default Time System type declared in
 *   the Plugin Parameters.
 * 
 * ---
 * 
 * <Pause Game Time>
 * 
 * - Used for: Map Notetags
 * - While the player is on this map, prevent Game Time from progressing
 *   forward.
 * - This does NOT apply to Real Time.
 * - The Plugin Command to pause/unpause Game Time will have no effect on any
 *   map that has this notetag.
 * 
 * ---
 * 
 * === Time Tone-Related Notetags ===
 * 
 * ---
 * 
 * <No Time Tone>
 * <Time Tone>
 * 
 * - Used for: Map Notetags
 * - Insert one of these notetags into your map to decide if you want the map
 *   to use the time-based screen tone (or overlay for those using the
 *   VisuMZ_2_LightingEffects plugin).
 *   - Places where you wouldn't want time tones would be indoor areas where
 *     the screen tone/overlay wouldn't matter.
 *   - Places where you would want to use time tones would be outdoor areas
 *     where the screen tone/overlay would matter.
 * - If this notetag is not used, use the default Time Tone type declared in
 *   the Plugin Parameters.
 * 
 * ---
 * 
 * === HUD-Related Notetags ===
 * 
 * ---
 * 
 * <Show Date Time HUD>
 * <Hide Date Time HUD>
 * 
 * - Used for: Map Notetags
 * - Insert one of these notetags into your map to decide if you want the map
 *   to show the Date/Time HUD or not.
 *   - If the player has opted to hide the Date/Time HUD in the options, that
 *     will take priority over the map notetag deciding to show it.
 *   - If the game dev opted to hide the Date/Time HUD through Plugin Commands,
 *     that will take priority over the map notetag deciding to show it.
 * - If this notetag is not used, use the default setting visuals declared in
 *   the Plugin Parameters.
 * 
 * ---
 * 
 * === Battle-Related Notetags ===
 * 
 * ---
 * 
 * <Encounter Hour: x>
 * <Encounter Hours: x, x, x>
 * 
 * <Encounter Weekday: x>
 * <Encounter Weekdays: x, x, x>
 * 
 * <Encounter Date: x>
 * <Encounter Dates: x, x, x>
 * 
 * <Encounter Month: x>
 * <Encounter Months: x, x, x>
 * 
 * - Used for: Troop Page Comment Tags
 * - Requires VisuMZ_1_BattleCore!
 * - Makes this encounter only appear during the specified hours, weekdays,
 *   dates, and/or months.
 * - Replace 'x' with a number representing the hour, weekday, date, or month.
 *   - Hours start at 0.
 *   - Weekdays, dates, and months start at 1.
 *   - Insert multiple 'x' values to cover more instances.
 * - You can use multiple combinations of types together, like in order to make
 *   a troop encounter that only occurs during the last day of the year by
 *   using the Month and Date comment tags together.
 * - This will NOT work with a Base Troop. You will get an alert saying so.
 *   - Why? Because this can cause all of the troops in the game to just shut
 *     off and you don't want that.
 * 
 * ---
 * 
 * <Encounter Season: type>
 * <Encounter Seasons: type, type, type>
 * 
 * <Encounter Cycle: type>
 * <Encounter Cycle: type, type, type>
 * 
 * - Used for: Troop Page Comment Tags
 * - Requires VisuMZ_1_BattleCore!
 * - Makes this encounter only appear during the specified seasons or parts of
 *   the day cycle.
 * - Replace 'type' with a string representing the season or day cycle type.
 *   - Seasons are: "spring", "summer", "autumn", "winter" (no quotes).
 *   - Cycles are: "dawn", "day", "dusk", "night" (no quotes).
 *   - Insert multiple 'type' values to cover more instances.
 * - You can use multiple combinations of types together, like in order to make
 *   a troop encounter that only occurs during winter and at night by using the
 *   two comment tags together.
 * - This will NOT work with a Base Troop. You will get an alert saying so.
 *   - Why? Because this can cause all of the troops in the game to just shut
 *     off and you don't want that.
 * 
 * ---
 * 
 * <season Battleback1: filename>
 * <season Battleback2: filename>
 * 
 * - Used for: Map Notetags
 * - Requires VisuMZ_1_BattleCore!
 * - Changes the primary map battleback(s) to the designated 'filename' when
 *   the player has entered the map at a specific 'season'.
 *   - If the player has entered the map at a specific 'season', but time has
 *     moved forward and the season has changed, the season will be whatever it
 *     was upon the time the player has entered in order to prevent any weird
 *     and out of place transitions from happening.
 * - Replace 'season' with a string representing the season.
 *   - Seasons are: "spring", "summer", "autumn", "winter" (no quotes).
 * - Replace 'filename' with the filename of the graphic to use. Do not insert
 *   any extensions. This means the file 'Castle1.png' will be only inserted
 *   as 'Castle1' without the '.png' at the end.
 * - Insert multiples of these notetags to declare different settings for
 *   different seasons.
 * - *NOTE: This will override any specified battleback settings.
 * 
 * ---
 * 
 * <season Region x Battleback1: filename>
 * <season Region x Battleback2: filename>
 * 
 * - Used for: Map Notetags
 * - Requires VisuMZ_1_BattleCore!
 * - Changes the primary map battleback(s) to the designated 'filename' when
 *   the player has entered the map at a specific 'season' and while on a
 *   specific 'region' on the map.
 *   - If the player has entered the map at a specific 'season', but time has
 *     moved forward and the season has changed, the season will be whatever it
 *     was upon the time the player has entered in order to prevent any weird
 *     and out of place transitions from happening.
 * - Replace 'season' with a string representing the season.
 *   - Seasons are: "spring", "summer", "autumn", "winter" (no quotes).
 * - Replace 'x' with a number representing the region ID you wish to use.
 * - Replace 'filename' with the filename of the graphic to use. Do not insert
 *   any extensions. This means the file 'Castle1.png' will be only inserted
 *   as 'Castle1' without the '.png' at the end.
 * - Insert multiples of these notetags to declare different settings for
 *   different season and region combinations.
 * - *NOTE: This will override any specified battleback settings.
 * 
 * ---
 * 
 * === Tileset-Related Notetags ===
 * 
 * ---
 * 
 * <type Swap To: x>
 * 
 * - Used for: Tileset Notetags
 * - If a map loads a tileset with this notetag and it happens to be that
 *   season, swap to 'x' tileset instead and repeat the check.
 *   - The repeated check will only last for 5 checks max for each map loading.
 * - Replace 'type' with a string representing the season or cycle.
 *   - Seasons are: "spring", "summer", "autumn", "winter" (no quotes).
 *   - Cycles are: "dawn", "day", "dusk", "night" (no quotes).
 *   - Priority will be given to seasons first before cycles.
 *   - Insert multiples of this notetag to cover different cases.
 * - Each successful check will result in another check on the newer tileset
 *   for up to 5 times.
 * - This can be chained in such a way where an "Outdoor" tileset can chain
 *   into something like "Summer Outdoor", which can then be chained into
 *   "Summer Outdoor Day" or "Summer Outdoor Night" for more accuracy.
 * - Priority will be given to seasons first, then  the day cycles (dawn, day,
 *   dusk, night). This way, you can ensure that the tileset you're using
 *   matches the conditions of the season or time of day if so desired.
 * - If time changes into a new season or day cycle while on the map, there
 *   won't be any changes made immediately. Instead, the player must exit and
 *   reenter the map for the changes to be seen. This is to prevent any awkward
 *   changes and transitions that may occur otherwise.
 * 
 * ---
 * 
 * <Bypass Tileset Swap>
 * 
 * - Used for: Map Notetags
 * - If a map with this notetag loads a tileset that would normally swap out,
 *   this will prevent it from happening.
 * - This can be used for things like flashbacks where it would make sense for
 *   a specific tileset to be used as opposed to the current season's variant.
 * 
 * ---
 * 
 * === Shop-Related Notetags ===
 * 
 * ---
 * 
 * <Shop Buy Hour: x>
 * <Shop Buy Hours: x, x, x>
 * 
 * <Shop Buy Weekday: x>
 * <Shop Buy Weekdays: x, x, x>
 * 
 * <Shop Buy Date: x>
 * <Shop Buy Dates: x, x, x>
 * 
 * <Shop Buy Month: x>
 * <Shop Buy Months: x, x, x>
 * 
 * - Used for: Item, Weapon, Armor Notetags
 * - Requires VisuMZ_1_ItemsEquipsCore!
 * - These shop listings can only be bought at specific hours, weekdays, dates,
 *   and/or months.
 * - Replace 'x' with a number representing the hour, weekday, date, or month.
 *   - Hours start at 0.
 *   - Weekdays, dates, and months start at 1.
 *   - Insert multiple 'x' values to cover more instances.
 * - You can use multiple combinations of types together, like in order to make
 *   a shop listing that only appears during the last day of the year by using
 *   the Month and Date notetags together.
 * 
 * ---
 * 
 * <Shop Buy Season: type>
 * <Shop Buy Seasons: type, type, type>
 * 
 * <Shop Buy Cycle: type>
 * <Shop Buy Cycle: type, type, type>
 * 
 * - Used for: Item, Weapon, Armor Notetags
 * - Requires VisuMZ_1_ItemsEquipsCore!
 * - Makes this shop listing only appear during the specified seasons or parts
 *   of the day cycle.
 * - Replace 'type' with a string representing the season or day cycle type.
 *   - Seasons are: "spring", "summer", "autumn", "winter" (no quotes).
 *   - Cycles are: "dawn", "day", "dusk", "night" (no quotes).
 *   - Insert multiple 'type' values to cover more instances.
 * - You can use multiple combinations of types together, like in order to make
 *   a shop listing that onlappears occurs during winter and at night by using
 *   the two notetags together.
 * 
 * ---
 * 
 * <Shop Price Hour x: y%>
 * <Shop Price Hours x, x, x: y%>
 * 
 * <Shop Price Weekday x: y%>
 * <Shop Price Weekdays x, x, x: y%>
 * 
 * <Shop Price Date x: y%>
 * <Shop Price Dates x, x, x: y%>
 * 
 * <Shop Price Month x: y%>
 * <Shop Price Months x, x, x: y%>
 * 
 * - Used for: Item, Weapon, Armor Notetags
 * - Requires VisuMZ_1_ItemsEquipsCore!
 * - These shop listings will have their (gold only) prices affected by 'y%'
 *   when it is the specific hour, weekday, date, and/or month.
 * - This ONLY affects gold prices and does not affect anything else that may
 *   be added by other plugins such as VisuMZ_2_MoreCurrencies.
 * - Replace 'x' with a number representing the hour, weekday, date, or month.
 *   - Hours start at 0.
 *   - Weekdays, dates, and months start at 1.
 *   - Insert multiple 'x' values to cover more instances.
 * - Replace 'y' with a number representing the percent change for the price.
 * - If multiples of these notetags are used together, the effects will be
 *   multiplicative.
 *   - For example, if price drops by 50% at the last hours of the work day,
 *     and the price also drops by 50% at the last day of the week, then the
 *     last hours of the last day of the week will have the price drop to 25%.
 * 
 * ---
 * 
 * <Shop Price Spring Months: y%>
 * <Shop Price Summer Months: y%>
 * <Shop Price Autumn Months: y%>
 * <Shop Price Winter Months: y%>
 * 
 * <Shop Price Weekdays Only: y%>
 * <Shop Price Weekends Only: y%>
 * 
 * <Shop Price Dawn Hours: y%>
 * <Shop Price Day Hours: y%>
 * <Shop Price Dusk Hours: y%>
 * <Shop Price Night Hours: y%>
 * 
 * - Used for: Item, Weapon, Armor Notetags
 * - Requires VisuMZ_1_ItemsEquipsCore!
 * - These shop listings will have their (gold only) prices affected by 'y%'
 *   when it is the specific season, weekday type, or day cycle.
 * - This ONLY affects gold prices and does not affect anything else that may
 *   be added by other plugins such as VisuMZ_2_MoreCurrencies.
 * - Replace 'y' with a number representing the percent change for the price.
 * - If multiples of these notetags are used together, the effects will be
 *   multiplicative.
 *   - For example, if price drops by 50% at the dusk hours of the work day,
 *     and the price also drops by 50% at the weekend, then the dusk hours of a
 *     weekend will have the price drop to 25%.
 * 
 * ---
 * 
 * === Skill-Related Notetags ===
 * 
 * ---
 * 
 * <Require Hour x: y%>
 * <Require Hours x, x, x: y%>
 * 
 * <Require Weekday x: y%>
 * <Require Weekdays x, x, x: y%>
 * 
 * <Require Date x: y%>
 * <Require Dates x, x, x: y%>
 * 
 * <Require Month x: y%>
 * <Require Months x, x, x: y%>
 * 
 * - Used for: Skill Notetags
 * - Requires VisuMZ_1_SkillsStatesCore!
 * - These skills can only be used during specific hours, weekdays, dates,
 *   and/or months.
 * - Replace 'x' with a number representing the hour, weekday, date, or month.
 *   - Hours start at 0.
 *   - Weekdays, dates, and months start at 1.
 *   - Insert multiple 'x' values to cover more instances.
 * - You can use multiple combinations of types together, like in order to make
 *   a skill that can only be used during the first month of the year and the
 *   first few days of the year by using those specific notetags together.
 * 
 * ---
 * 
 * <Require Season: type>
 * <Require Seasons: type, type, type>
 * 
 * <Require Cycle: type>
 * <Require Cycle: type, type, type>
 * 
 * - Used for: Skill Notetags
 * - Requires VisuMZ_1_SkillsStatesCore!
 * - These skills can only be used during specific seasons or day cycles.
 * - Replace 'type' with a string representing the season or day cycle type.
 *   - Seasons are: "spring", "summer", "autumn", "winter" (no quotes).
 *   - Cycles are: "dawn", "day", "dusk", "night" (no quotes).
 *   - Insert multiple 'type' values to cover more instances.
 * - You can use multiple combinations of types together, like in order to make
 *   a skill that can only be used during winter nights by using those specific
 *   notetags together.
 * 
 * ---
 * 
 * <type Cost If Hour x: y%>
 * <type Cost If Hours x, x, x: y%>
 * 
 * <type Cost If Weekday x: y%>
 * <type Cost If Weekdays x, x, x: y%>
 * 
 * <type Cost If Date x: y%>
 * <type Cost If Dates x, x, x: y%>
 * 
 * <type Cost If Month x: y%>
 * <type Cost If Months x, x, x: y%>
 * 
 * - Used for: Item, Weapon, Armor Notetags
 * - Requires VisuMZ_1_SkillsStatesCore!
 * - This skill's cost 'type' will be affected by 'y%' when it is the specific
 *   hour, weekday, date, and/or month.
 * - Replace 'type' with either 'HP', 'MP', or 'TP' to represent the cost type
 *   that you wish to affect.
 * - Replace 'x' with a number representing the hour, weekday, date, or month.
 *   - Hours start at 0.
 *   - Weekdays, dates, and months start at 1.
 *   - Insert multiple 'x' values to cover more instances.
 * - Replace 'y' with a number representing the percent change for the skill
 *   cost type.
 * - If multiples of these notetags are used together, the effects will be
 *   multiplicative.
 *   - For example, if skill cost drops by 50% at the last hours of the day,
 *     and the skill cost also drops by 50% at the last day of the week, then
 *     the last hours of the last day of the week will have the cost drop to
 *     a multiplicative 25%.
 * 
 * ---
 * 
 * <type Cost If Spring Months: y%>
 * <type Cost If Summer Months: y%>
 * <type Cost If Autumn Months: y%>
 * <type Cost If Winter Months: y%>
 * 
 * <type Cost If Weekdays Only: y%>
 * <type Cost If Weekends Only: y%>
 * 
 * <type Cost If Dawn Hours: y%>
 * <type Cost If Day Hours: y%>
 * <type Cost If Dusk Hours: y%>
 * <type Cost If Night Hours: y%>
 * 
 * - Used for: Item, Weapon, Armor Notetags
 * - Requires VisuMZ_1_SkillsStatesCore!
 * - This skill's cost 'type' will be affected by 'y%' when it is the specific
 *   season, weekday type, or day cycle.
 * - Replace 'type' with either 'HP', 'MP', or 'TP' to represent the cost type
 *   that you wish to affect.
 * - Replace 'y' with a number representing the percent change for the skill
 *   cost type.
 * - If multiples of these notetags are used together, the effects will be
 *   multiplicative.
 *   - For example, if skill cost drops by 50% at the dusk hours of the day,
 *     and the skill cost also drops by 50% at the weekend, then the dusk hours
 *     of a weekend will have the skill cost drop to 25%.
 * 
 * ---
 * 
 * <Damage If Hour x: y%>
 * <Damage If Hours x, x, x: y%>
 * 
 * <Healing If Hour x: y%>
 * <Healing If Hours x, x, x: y%>
 * 
 * <Damage If Weekday x: y%>
 * <Damage If Weekdays x, x, x: y%>
 * 
 * <Healing If Weekday x: y%>
 * <Healing If Weekdays x, x, x: y%>
 * 
 * <Damage If Date x: y%>
 * <Damage If Dates x, x, x: y%>
 * 
 * <Healing If Date x: y%>
 * <Healing If Dates x, x, x: y%>
 * 
 * <Damage If Month x: y%>
 * <Damage If Months x, x, x: y%>
 * 
 * <Healing If Month x: y%>
 * <Healing If Months x, x, x: y%>
 * 
 * - Used for: Item, Weapon, Armor Notetags
 * - Requires VisuMZ_1_SkillsStatesCore!
 * - This skill's damage or healing dealt will be affected by 'y%' when it is
 *   the specific hour, weekday, date, and/or month.
 * - Replace 'x' with a number representing the hour, weekday, date, or month.
 *   - Hours start at 0.
 *   - Weekdays, dates, and months start at 1.
 *   - Insert multiple 'x' values to cover more instances.
 * - Replace 'y' with a number representing the percent change for the skill's
 *   dealt damage or healing.
 * - If multiples of these notetags are used together, the effects will be
 *   multiplicative.
 *   - For example, if skill damage/healing drops by 50% at the last hours of
 *     the day, and the skill damage/healing also drops by 50% at the last day
 *     of the week, then the last hours of the last day of the week will have
 *     the damage/healing drop to a multiplicative 25%.
 * 
 * ---
 * 
 * <Damage If Spring Months: y%>
 * <Damage If Summer Months: y%>
 * <Damage If Autumn Months: y%>
 * <Damage If Winter Months: y%>
 * 
 * <Healing If Spring Months: y%>
 * <Healing If Summer Months: y%>
 * <Healing If Autumn Months: y%>
 * <Healing If Winter Months: y%>
 * 
 * <Damage If Weekdays Only: y%>
 * <Damage If Weekends Only: y%>
 * 
 * <Healing If Weekdays Only: y%>
 * <Healing If Weekends Only: y%>
 * 
 * <Damage If Dawn Hours: y%>
 * <Damage If Day Hours: y%>
 * <Damage If Dusk Hours: y%>
 * <Damage If Night Hours: y%>
 * 
 * <Healing If Dawn Hours: y%>
 * <Healing If Day Hours: y%>
 * <Healing If Dusk Hours: y%>
 * <Healing If Night Hours: y%>
 * 
 * - Used for: Item, Weapon, Armor Notetags
 * - Requires VisuMZ_1_SkillsStatesCore!
 * - This skill's damage or healing dealt will be affected by 'y%' when it is
 *   the specific season, weekday type, or day cycle.
 * - Replace 'y' with a number representing the percent change for the skill
 *   cost type.
 * - If multiples of these notetags are used together, the effects will be
 *   multiplicative.
 *   - For example, if skill damage/healing drops by 50% at the dusk hours of
 *     the day, and the skill damage/healing also drops by 50% at the weekend,
 *     then the dusk hours of a weekend will have the damage/heal drop to 25%.
 * 
 * ---
 * 
 * ===
 * 
 * === State-Related Notetags ===
 * 
 * ---
 * 
 * <Turns If Hour x: +y>
 * <Turns If Hour x: -y>
 * 
 * <Turns If Hours x, x, x: +y>
 * <Turns If Hours x, x, x: -y>
 * 
 * <Turns If Weekday x: +y>
 * <Turns If Weekday x: -y>
 * 
 * <Turns If Weekdays x, x, x: +y>
 * <Turns If Weekdays x, x, x: -y>
 * 
 * <Turns If Date x: +y>
 * <Turns If Date x: -y>
 * 
 * <Turns If Dates x, x, x: +y>
 * <Turns If Dates x, x, x: -y>
 * 
 * <Turns If Month x: +y>
 * <Turns If Month x: -y>
 * 
 * <Turns If Months x, x, x: +y>
 * <Turns If Months x, x, x: -y>
 * 
 * - Used for: State Notetags
 * - Requires VisuMZ_1_SkillsStatesCore!
 * - These state durations will have their turn counts affected by '+y' or '-y'
 *   when it is the specific hour, weekday, date, and/or month.
 * - Replace 'x' with a number representing the hour, weekday, date, or month.
 *   - Hours start at 0.
 *   - Weekdays, dates, and months start at 1.
 *   - Insert multiple 'x' values to cover more instances.
 * - Replace 'y' with a number representing the turn count change.
 * - If multiples of these notetags are used together, the effects will be
 *   additive.
 *   - For example, if state's turn count drops by -1 at the last hours of the
 *     day, and state's turn count also drops by -1 at the last day of the
 *     week, then the last hours of the last day of the week will have the
 *     state's turn count drop by -2.
 * 
 * ---
 * 
 * <Turns If Spring Months: +y>
 * <Turns If Spring Months: -y>
 * 
 * <Turns If Summer Months: +y>
 * <Turns If Summer Months: -y>
 * 
 * <Turns If Autumn Months: +y>
 * <Turns If Autumn Months: -y>
 * 
 * <Turns If Winter Months: +y>
 * <Turns If Winter Months: -y>
 * 
 * <Turns If Weekdays Only: +y>
 * <Turns If Weekdays Only: -y>
 * 
 * <Turns If Weekends Only: +y>
 * <Turns If Weekends Only: -y>
 * 
 * <Turns If Dawn Hours: +y>
 * <Turns If Dawn Hours: -y>
 * 
 * <Turns If Day Hours: +y>
 * <Turns If Day Hours: -y>
 * 
 * <Turns If Dusk Hours: +y>
 * <Turns If Dusk Hours: -y>
 * 
 * <Turns If Night Hours: +y>
 * <Turns If Night Hours: -y>
 * 
 * - Used for: State Notetags
 * - Requires VisuMZ_1_SkillsStatesCore!
 * - These state durations will have their turn counts affected by '+y' or '-y'
 *   when it is the specific season, weekday type, or day cycle.
 * - Replace 'y' with a number representing the turn count change.
 * - If multiples of these notetags are used together, the effects will be
 *   additive.
 *   - For example, if state's turn count drops by -1 at the dusk hours of the
 *     day, and state's turn count also drops by -1 on weekends, then the dusk
 *     hours of a weekend day will have the state's turn count drop by -2.
 * 
 * ---
 *
 * ============================================================================
 * Available Text Codes
 * ============================================================================
 *
 * The following are text codes that you may use with this plugin. 
 *
 * === Game Time-Related Text Codes ===
 * 
 * ---
 *
 * --------------------   -----------------------------------------------------
 * Text Code              Effect (Requires VisuMZ_1_MessageCore)
 * --------------------   -----------------------------------------------------
 * 
 * <GameYear>             Returns the Game Time year's number.
 * <GameYearP>            Returns the Game Time year's number twice padded.
 * 
 * <GameMonth>            Returns the Game Time month's name.
 * <GameMonthA>           Returns the Game Time month's abbreviated name.
 * <GameMonthN>           Returns the Game Time month's number.
 * <GameMonthP>           Returns the Game Time month's number twice padded.
 * 
 * <GameSeason>           Returns the Game Time current season's name.
 * 
 * <GameDate>             Returns the Game Time date's number.
 * <GameDateP>            Returns the Game Time date's number twice padded.
 * 
 * <GameWeekday>          Returns the Game Time weekday's name.
 * <GameWeekdayA>         Returns the Game Time weekday's abbreviated name.
 * <GameWeekdayT>         Returns the Game Time weekday's type.
 * 
 * <GameHour>             Returns the Game Time hour's number.
 * <GameHourP>            Returns the Game Time hour's number twice padded.
 * <GameHourM>            Returns the Game Time military hour's number.
 * <GameHourP>            Returns the Game Time military hour's number padded.
 * 
 * <GameMinute>           Returns the Game Time minute's number.
 * <GameMinuteP>          Returns the Game Time minute's number twice padded.
 * 
 * <GameMeridiem>         Returns the Game Time meridiem (AM/PM).
 * 
 * <GameDayCycle>         Returns the Game Time day cycle.
 * 
 * ---
 *
 * === Real Time-Related Text Codes ===
 * 
 * ---
 *
 * --------------------   -----------------------------------------------------
 * Text Code              Effect (Requires VisuMZ_1_MessageCore)
 * --------------------   -----------------------------------------------------
 * 
 * <RealYear>             Returns the Real Time year's number.
 * <RealYearP>            Returns the Real Time year's number twice padded.
 * 
 * <RealMonth>            Returns the Real Time month's name.
 * <RealMonthA>           Returns the Real Time month's abbreviated name.
 * <RealMonthN>           Returns the Real Time month's number.
 * <RealMonthP>           Returns the Real Time month's number twice padded.
 * 
 * <RealSeason>           Returns the Real Time current season's name.
 * 
 * <RealDate>             Returns the Real Time date's number.
 * <RealDateP>            Returns the Real Time date's number twice padded.
 * 
 * <RealWeekday>          Returns the Real Time weekday's name.
 * <RealWeekdayA>         Returns the Real Time weekday's abbreviated name.
 * <RealWeekdayT>         Returns the Real Time weekday's type.
 * 
 * <RealHour>             Returns the Real Time hour's number.
 * <RealHourP>            Returns the Real Time hour's number twice padded.
 * <RealHourM>            Returns the Real Time military hour's number.
 * <RealHourP>            Returns the Real Time military hour's number padded.
 * 
 * <RealMinute>           Returns the Real Time minute's number.
 * <RealMinuteP>          Returns the Real Time minute's number twice padded.
 * 
 * <RealSecond>           Returns the Real Time second's number.
 * <RealSecondP>          Returns the Real Time second's number twice padded.
 * 
 * <RealMeridiem>         Returns the Real Time meridiem (AM/PM).
 * 
 * <RealDayCycle>         Returns the Real Time day cycle.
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
 * === Game Time Plugin Commands ===
 * 
 * ---
 * 
 * Game Time: Change Date To
 * - Changes the Game Time's date to a specific date.
 * - Does not affect time. Does NOT affect time.
 * 
 *   Year:
 *   - Changes Game Time's year to this.
 *   - You may use JavaScript code.
 * 
 *   Month:
 *   - Changes Game Time's month to this.
 *   - You may use JavaScript code.
 * 
 *     Allow Overflow?:
 *     - If allow overflow, excess months increase year count.
 *     - If not, excess months are clamped to what's allowed.
 * 
 *   Date:
 *   - Changes Game Time's date to this.
 *   - You may use JavaScript code. Overflow is calculated.
 * 
 *     Allow Overflow?:
 *     - If allow overflow, excess days increase month count.
 *     - If not, excess days are clamped to what's allowed.
 * 
 * ---
 * 
 * Game Time: Change Time To
 * - Changes the Game Time's time to a specific time.
 * - Does not affect time. CAN affect date and weekday.
 * 
 *   Hour:
 *   - Changes Game Time's hour to this.
 *   - You may use JavaScript code. Excess hours changes date.
 * 
 *     Allow Overflow?:
 *     - If allow overflow, excess hours increase date count.
 *     - If not, excess hours are clamped to what's allowed.
 * 
 *   Minute:
 *   - Changes Game Time's minute to this.
 *   - You may use JavaScript code. Overflow is calculated.
 * 
 *     Allow Overflow?:
 *     - If allow overflow, excess minutes increase hour count.
 *     - If not, excess minutes are clamped to what's allowed.
 * 
 * ---
 * 
 * Game Time: Pause Time Start
 * - Pauses time from going forward while in Game Time.
 * - This only pauses Game Time. Events and Timers can still move.
 * 
 * ---
 * 
 * Game Time: Pause Time End
 * - Allows Game Time to resume moving.
 * 
 * ---
 * 
 * Game Time: Record to Variable(s)
 * - Records game Time data to select variable(s).
 * - This only records the data for this moment.
 * - Does NOT overwrite automatic variables used in Plugin Parameters.
 * 
 *   Calendar:
 * 
 *     Year Variable:
 *     - Select a variable to record the year.
 *     - Leave at 0 to not use.
 * 
 *     Month Variable:
 *     - Select a variable to record the month.
 *     - Leave at 0 to not use.
 * 
 *     Date Variable:
 *     - Select a variable to record the date.
 *     - Leave at 0 to not use.
 * 
 *     Full Date Variable:
 *     - Select a variable to record the full date.
 *     - Leave at 0 to not use.
 *     - Result is year + month (2 digits) + date (2 digits)
 *       - For example, Year 2, Month 4, Date 12 will yield 20412
 * 
 *   Weekday:
 * 
 *     Weekday Variable:
 *     - Select a variable to record the weekday.
 *     - Leave at 0 to not use.
 * 
 *   Time:
 * 
 *     Hour Variable:
 *     - Select a variable to record the hour.
 *     - Leave at 0 to not use.
 * 
 *     Minute Variable:
 *     - Select a variable to record the minute.
 *     - Leave at 0 to not use.
 * 
 *     Full Time Variable:
 *     - Select a variable to record the full time.
 *     - Leave at 0 to not use.
 *     - Result is hour + minutes (2 digits) + seconds (2 digits)
 *       - For example, Hour 16, Minute 8, Seconds 0 will yield 160800
 * 
 * ---
 * 
 * Game Time: Time Dilation Change
 * - Changes how fast it takes for a minute to pass in Game Time.
 * 
 *   MS Per Game Minute:
 *   - How many milliseconds will count as a game minute?
 *   - 1000 milliseconds = 1 real life second.
 * 
 * ---
 * 
 * Game Time: Time Dilation Clear
 * - Clears the time dilation and changes it back to default settings based on
 *   Plugin Parameters.
 * 
 * ---
 * 
 * === Real Time Plugin Commands ===
 * 
 * ---
 * 
 * Real Time: Record to Variable(s)
 * - Records Real Time data to select variable(s).
 * - This only records the data for this moment.
 * - Does NOT overwrite automatic variables used in Plugin Parameters.
 * 
 *   Calendar:
 * 
 *     Year Variable:
 *     - Select a variable to record the year.
 *     - Leave at 0 to not use.
 * 
 *     Month Variable:
 *     - Select a variable to record the month.
 *     - Leave at 0 to not use.
 * 
 *     Date Variable:
 *     - Select a variable to record the date.
 *     - Leave at 0 to not use.
 * 
 *     Full Date Variable:
 *     - Select a variable to record the full date.
 *     - Leave at 0 to not use.
 *     - Result is year + month (2 digits) + date (2 digits)
 *       - For example, Year 2, Month 4, Date 12 will yield 20412
 * 
 *   Weekday:
 * 
 *     Weekday Variable:
 *     - Select a variable to record the weekday.
 *     - Leave at 0 to not use.
 * 
 *   Time:
 * 
 *     Hour Variable:
 *     - Select a variable to record the hour.
 *     - Leave at 0 to not use.
 * 
 *     Minute Variable:
 *     - Select a variable to record the minute.
 *     - Leave at 0 to not use.
 * 
 *     Second Variable:
 *     - Select a variable to record the second.
 *     - Leave at 0 to not use.
 * 
 *     Full Time Variable:
 *     - Select a variable to record the full time.
 *     - Leave at 0 to not use.
 *     - Result is hour + minutes (2 digits) + seconds (2 digits)
 *       - For example, Hour 16, Minute 8, Seconds 0 will yield 160800
 * 
 * ---
 * 
 * === HUD Plugin Commands ===
 * 
 * ---
 * 
 * HUD: Show/Hide
 * - Makes the Date & Time HUD visible or hidden.
 * - Does not affect maps with forced hidden notetags.
 * 
 *   Show/Hide?:
 *   - Shows/hides Date & Time HUD on the map scene.
 * 
 * ---
 *
 * ============================================================================
 * Script Calls
 * ============================================================================
 *
 * The following are Script Calls that can be used with this plugin. These are
 * made for JavaScript proficient users. We are not responsible if you use them
 * incorrectly or for unintended usage.
 *
 * ---
 * 
 * === Date and Time-Related Script Calls ===
 * 
 * ---
 *
 * TimeManager.getYear()
 * 
 * - Gets the current year.
 * - Works for both Game Time and Real Time.
 *   - The value received will depend on which mode you're using at the moment.
 * - Returns a numeric value.
 *
 * ---
 *
 * TimeManager.getMonth()
 * 
 * - Gets the current month.
 * - Works for both Game Time and Real Time.
 *   - The value received will depend on which mode you're using at the moment.
 * - Returns a numeric value.
 *   - The first month starts at 1.
 *
 * ---
 *
 * TimeManager.getDate()
 * 
 * - Gets the current date.
 * - Works for both Game Time and Real Time.
 *   - The value received will depend on which mode you're using at the moment.
 * - Returns a numeric value.
 *   - The first date starts at 1.
 *
 * ---
 *
 * TimeManager.getWeekday()
 * 
 * - Gets the current weekday.
 * - Works for both Game Time and Real Time.
 *   - The value received will depend on which mode you're using at the moment.
 * - Returns a numeric value.
 *   - The first weekday starts at 1.
 *
 * ---
 *
 * TimeManager.getHour()
 * 
 * - Gets the current hour.
 * - Works for both Game Time and Real Time.
 *   - The value received will depend on which mode you're using at the moment.
 * - Returns a numeric value.
 *   - The first hour starts at 0.
 *
 * ---
 *
 * TimeManager.getMinute()
 * 
 * TimeManager.getMinuteRaw()
 * 
 * - Gets the current minute.
 * - Works for both Game Time and Real Time.
 *   - The value received will depend on which mode you're using at the moment.
 *   - If you are using Game Time, you may be using the Plugin Parameter called
 *     "Round Minutes to 10s" where it only shows the minute count for every 10
 *     minutes. The Raw version will return the actual minute value while the
 *     non-raw version will show the selected version if enabled.
 * - Returns a numeric value.
 *   - The first minute starts at 0.
 *
 * ---
 *
 * TimeManager.getSecond()
 * 
 * - Gets the current minute.
 * - Only works for Real Time.
 * - Game Time does not use seconds and if you use this, you will always get 0.
 * - Returns a numeric value.
 *   - The first second starts at 0.
 *
 * ---
 *
 * TimeManager.checkSeason()
 * 
 * - Checks the current season based on what month it currently is.
 * - Works for both Game Time and Real Time.
 *   - The value received will depend on which mode you're using at the moment.
 * - Returns a numeric value.
 *   - 1 means Spring.
 *   - 2 means Summer.
 *   - 3 means Autumn.
 *   - 4 means Winter.
 *
 * ---
 *
 * TimeManager.checkWeekdayType()
 * 
 * - Checks the current weekday type based on what weekday it currently is.
 * - Works for both Game Time and Real Time.
 *   - The value received will depend on which mode you're using at the moment.
 * - Returns a numeric value.
 *   - 1 means Weekday.
 *   - 2 means Weekend.
 *
 * ---
 *
 * TimeManager.checkDayCycle()
 * 
 * - Checks the current day cycle based on what hour it currently is.
 * - Works for both Game Time and Real Time.
 *   - The value received will depend on which mode you're using at the moment.
 * - Returns a numeric value.
 *   - 1 means Dawn.
 *   - 2 means Day.
 *   - 3 means Dusk.
 *   - 4 means Night.
 *
 * ---
 *
 * TimeManager.forceRefreshHUD()
 * 
 * - For the moment you need force the HUD to refresh.
 * - Does not happen if you're not on the map and/or not using the HUD.
 *
 * ---
 *
 * ============================================================================
 * Plugin Parameters: Default Settings
 * ============================================================================
 *
 * These are the default settings for the plugin that determines time type
 * and time-based screen tones/overlays.
 *
 * ---
 *
 * Default Settings
 * 
 *   Default Map Time Type:
 *   - What do you want to be the default time system?
 *   - Change per map with <Time System: x> notetag.
 *     - None - Time doesn't pass on most maps
 *     - Game - Time passes based on game rules
 *     - Real - Time passes based on real life
 * 
 *   Default Map Time Tone:
 *   - Do maps have time-based screen tones/tints?
 *   - Can change with <No Time Tone> or <Time Tone> notetags.
 *
 * ---
 *
 * ============================================================================
 * Plugin Parameters: Game Time General Settings
 * ============================================================================
 *
 * Here are the general settings regarding Game Time.
 *
 * ---
 * 
 * Starting Data:
 * 
 *   Start Year:
 *   - What is the number of the starting year?
 * 
 *   Start Month:
 *   - What is the number of the starting month?
 * 
 *   Start Date:
 *   - What is the number of the starting date?
 * 
 *   Start Weekday:
 *   - What is the number of the starting weekday?
 * 
 *   Start Hour:
 *   - What is the number of the starting hour?
 * 
 *   Start Minute:
 *   - What is the number of the starting minute?
 * 
 * ---
 * 
 * Game Time Mechanics:
 * 
 *   MS Per Game Minute:
 *   - How many milliseconds will count as a game minute?
 *   - 1000 milliseconds = 1 real life second.
 * 
 *   Minutes in an Hour:
 *   - How many minutes are there in an hour?
 *   - This is for Game Time only.
 * 
 *   Round Minutes to 10s:
 *   - Rounds the displayed minutes to 10's so they only visually update every
 *     10 Game Time minutes.
 * 
 *   Hours in a Day:
 *   - How many hours are there in a day? This is for Game Time only.
 * 
 *   JS: Check Leap Year:
 *   - Code used to determine how a year is considered a leap year.
 * 
 * ---
 * 
 * Pause Conditions:
 * 
 *   If Event Running:
 *   - Pauses Game Time update if an event is running?
 *   - Doesn't apply to Parallels. Applies to Autorun.
 * 
 *   If Forced Player Move:
 *   - Pauses Game Time update if player movement is forced?
 *   - Doesn't apply to Parallels. Applies to Autorun.
 * 
 *   If Gather Followers:
 *   - Pauses Game Time update if followers are gathering?
 *   - Doesn't apply to Parallels. Applies to Autorun.
 * 
 *   If Vehicle Entry/Exit:
 *   - Pauses Game Time update if followers are gathering?
 *   - Doesn't apply to Parallels. Applies to Autorun.
 * 
 * ---
 * 
 * Month Structure:
 * 
 *   List of Months:
 *   - Here, adjust the in-game months for Game Time.
 *   - Months will occur in the order they're in.
 * 
 *     Name:
 *     - What is the name of the month?
 * 
 *     Abbreviation:
 *     - What is the abbreviation of this month?
 * 
 *     Total Days:
 *     - How many days are there in this month?
 * 
 *       Leap Month?:
 *       - Is this month a leap month?
 *       - It'll get an extra day each leap year.
 * 
 *     Season:
 *     - What season is this month a part of?
 *       - Spring
 *       - Summer
 *       - Autumn
 *       - Winter
 * 

 * 
 * ---
 * 
 * Weekday Structure:
 * 
 *   List of Weekdays:
 *   - Here, adjust the in-game weekdays for Game Time.
 *   - Weekdays will occur in the order they're in.
 *
 *     Name:
 *     - What is the name of this weekday?
 * 
 *     Abbreviation:
 *     - What is the abbreviation of this weekday?
 * 
 *     Weekday Type:
 *     - Is this day part of the weekdays or weekend?
 *       - Weekday
 *       - Weekend
 * 
 * ---
 * 
 * Day Structure:
 * 
 *   Dawn Hours:
 *   - What hours are considered "Dawn" hours?
 *   - This is for Game Time only.
 * 
 *   Day Hours:
 *   - What hours are considered "Day" hours?
 *   - This is for Game Time only.
 * 
 *   Dusk Hours:
 *   - What hours are considered "Dusk" hours?
 *   - This is for Game Time only.
 * 
 *   Night Hours:
 *   - What hours are considered "Night" hours?
 *   - This is for Game Time only.
 *
 * ---
 *
 * ============================================================================
 * Plugin Parameters: Game Time Tone Settings
 * ============================================================================
 * 
 * These settings determine the screen tones used for Game Time and will occur
 * the order the hours appear.
 *
 * ---
 *
 * Tone Settings
 * 
 *   Tone:
 *   - What tone/tint is used for various Game Time hours?
 *   - Format: [Red, Green, Blue, Gray]. Starts at 0:00.
 *
 * ---
 *
 * ============================================================================
 * Plugin Parameters: Game Time Overlay Settings
 * ============================================================================
 * 
 * These settings determine the screen tones used for Game Time and will occur
 * the order the hours appear.
 * 
 * Requires VisuMZ_2_LightingEffects!
 *
 * ---
 *
 * Overlay Settings
 * 
 *   Overlay:
 *   - What overlay is used for this hour? Starts at 0:00.
 *   - Format: #rrggbb.
 *   - Requires VisuMZ_2_LightingEffects!
 *
 * ---
 *
 * ============================================================================
 * Plugin Parameters: Game Time Variables & Switches
 * ============================================================================
 *
 * Adjust the variables and switches that record data here. These will be
 * automatically updated upon time changes.
 * 
 * Changing these variables' values does not mean the Game Time will be
 * changed in-game. These variables are just for automatically reading what
 * the Game Time is. If you wish to change the Game Time, you will need to use
 * the Plugin Commands "Change Date To" and "Change Time To" instead.
 *
 * ---
 *
 * Calendar:
 * 
 *   Year Variable:
 *   - Select a variable to record the year.
 *   - Leave at 0 to not use.
 * 
 *   Month Variable:
 *   - Select a variable to record the month.
 *   - Leave at 0 to not use.
 * 
 *   Date Variable:
 *   - Select a variable to record the date.
 *   - Leave at 0 to not use.
 * 
 *   Full Date Variable:
 *   - Select a variable to record the full date.
 *   - Leave at 0 to not use.
 *   - Result is year + month (2 digits) + date (2 digits)
 *     - For example, Year 2, Month 4, Date 12 will yield 20412
 * 
 * ---
 * 
 * Weekday:
 * 
 *   Weekday Variable:
 *   - Select a variable to record the weekday.
 *   - Leave at 0 to not use.
 * 
 * ---
 * 
 * Time:
 * 
 *   Hour Variable:
 *   - Select a variable to record the hour.
 *   - Leave at 0 to not use.
 * 
 *   Minute Variable:
 *   - Select a variable to record the minute.
 *   - Leave at 0 to not use.
 * 
 *   Second Variable:
 *   - Select a variable to record the second.
 *   - Leave at 0 to not use.
 *   - Not available for Game Time.
 *
 *   Full Time Variable:
 *   - Select a variable to record the full time.
 *   - Leave at 0 to not use.
 *   - Result is hour + minutes (2 digits) + seconds (2 digits)
 *     - For example, Hour 16, Minute 8, Seconds 0 will yield 160800
 * 
 * ---
 * 
 * Seasons:
 * 
 *   Spring Switch:
 *   - Turns on when season is a "Spring" month.
 *   - Leave at 0 to not use.
 * 
 *   Summer Switch:
 *   - Turns on when season is a "Summer" month.
 *   - Leave at 0 to not use.
 * 
 *   Autumn Switch:
 *   - Turns on when season is a "Autumn" month.
 *   - Leave at 0 to not use.
 * 
 *   Winter Switch:
 *   - Turns on when season is a "Winter" month.
 *   - Leave at 0 to not use.
 * 
 * ---
 * 
 * Days:
 * 
 *   Weekday Switch:
 *   - Turns on when day is "Weekday". Leave at 0 to not use.
 * 
 *   Weekend Switch:
 *   - Turns on when day is "Weekend". Leave at 0 to not use.
 * 
 * ---
 * 
 * Hours:
 * 
 *   Dawn Switch:
 *   - Turns on when time is "Dawn" hours. Leave at 0 to not use.
 * 
 *   Day Switch:
 *   - Turns on when time is "Day" hours. Leave at 0 to not use.
 * 
 *   Dusk Switch:
 *   - Turns on when time is "Dusk" hours. Leave at 0 to not use.
 * 
 *   Night Switch:
 *   - Turns on when time is "Night" hours. Leave at 0 to not use.
 * 
 * ---
 *
 * ============================================================================
 * Plugin Parameters: Game Time Vocabulary Settings
 * ============================================================================
 *
 * Here are the vocabulary-related terms involving Game Time.
 *
 * ---
 * 
 * Seasons:
 * 
 *   Spring:
 *   - How "Spring" is displayed.
 * 
 *   Summer:
 *   - How "Summer" is displayed.
 * 
 *   Autumn:
 *   - How "Autumn" is displayed.
 * 
 *   Winter:
 *   - How "Winter" is displayed.
 * 
 * ---
 * 
 * Weekday Type:
 * 
 *   Weekday:
 *   - How "Weekday" is displayed.
 * 
 *   Weekend:
 *   - how "Weekend" is displayed.
 * 
 * ---
 * 
 * Time-Related:
 * 
 *   Meridiem:
 * 
 *     Ante Meridiem:
 *     - How "Ante Meridiem" is displayed.
 * 
 *     Post Meridiem:
 *     - How "Post Meridiem" is displayed.
 * 
 * ---
 * 
 * Day Cycle:
 * 
 *   Dawn:
 *   - How "Dawn" is displayed.
 * 
 *   Day:
 *   - How "Day" is displayed.
 * 
 *   Dusk:
 *   - How "Dusk" is displayed.
 * 
 *   Night:
 *   - How "Night" is displayed.
 *
 * ---
 *
 * ============================================================================
 * Plugin Parameters: Real Time General Settings
 * ============================================================================
 *
 * Here are the general settings regarding Real Time.
 *
 * ---
 * 
 * Seasonal Months:
 * 
 *   Spring Months:
 *   - Which Real Time months are Spring months for this game?
 * 
 *   Summer Months:
 *   - Which Real Time months are Summer months for this game?
 * 
 *   Autumn Months:
 *   - Which Real Time months are Autumn months for this game?
 * 
 *   Winter Months:
 *   - Which Real Time months are Winter months for this game?
 * 
 * ---
 * 
 * Week Structure:
 * 
 *   Weekdays:
 *   - Which Real Time weekdays are considered "Weekdays"?
 * 
 *   Weekends:
 *   - Which Real Time weekdays are considered "Weekends"?
 * 
 * ---
 * 
 * Day Structure:
 * 
 *   Dawn Hours:
 *   - What hours are considered "Dawn" hours?
 *   - Use military time.
 * 
 *   Day Hours:
 *   - What hours are considered "Day" hours?
 *   - Use military time.
 * 
 *   Dusk Hours:
 *   - What hours are considered "Dusk" hours?
 *   - Use military time.
 * 
 *   Night Hours:
 *   - What hours are considered "Night" hours?
 *   - Use military time.
 * 
 * ---
 * 
 * VisuMZ_1_SaveCore:
 * 
 *   Difference Variable:
 *   - Select a variable that records the time difference from the last save
 *     game and the current load game in minutes.
 * 
 * ---
 *
 * ============================================================================
 * Plugin Parameters: Real Time Tones & Overlay Settings
 * ============================================================================
 *
 * Adjust the tones and overlay settings to change what color the screen will
 * appear based on the time of day.
 *
 * ---
 * 
 * Screen Tones/Tints
 * 
 *   00:00 / 12 AM to 23:00 / 11 PM:
 *   - What tone/tint is used for this hour?
 *   - Format: [Red, Green, Blue, Gray]
 * 
 * ---
 * 
 * Screen Overlay
 * 
 *   00:00 / 12 AM to 23:00 / 11 PM:
 *   - What overlay is used for this hour?
 *   - Format: #rrggbb.
 *   - Requires VisuMZ_2_LightingEffects!
 * 
 * ---
 *
 * ============================================================================
 * Plugin Parameters: Real Time Variables & Switches
 * ============================================================================
 *
 * Adjust the variables and switches that record data here. These will be
 * automatically updated upon time changes.
 * 
 * Changing these variables' values does not mean the Real Time will be
 * changed in-game. These variables are just for automatically reading what
 * the Real Time is. Real Time value cannot be changed by the plugin.
 *
 * ---
 *
 * Calendar:
 * 
 *   Year Variable:
 *   - Select a variable to record the year.
 *   - Leave at 0 to not use.
 * 
 *   Month Variable:
 *   - Select a variable to record the month.
 *   - Leave at 0 to not use.
 * 
 *   Date Variable:
 *   - Select a variable to record the date.
 *   - Leave at 0 to not use.
 * 
 *   Full Date Variable:
 *   - Select a variable to record the full date.
 *   - Leave at 0 to not use.
 *   - Result is year + month (2 digits) + date (2 digits)
 *     - For example, Year 2, Month 4, Date 12 will yield 20412
 * 
 * ---
 * 
 * Weekday:
 * 
 *   Weekday Variable:
 *   - Select a variable to record the weekday.
 *   - Leave at 0 to not use.
 * 
 * ---
 * 
 * Time:
 * 
 *   Hour Variable:
 *   - Select a variable to record the hour.
 *   - Leave at 0 to not use.
 * 
 *   Minute Variable:
 *   - Select a variable to record the minute.
 *   - Leave at 0 to not use.
 * 
 *   Second Variable:
 *   - Select a variable to record the second.
 *   - Leave at 0 to not use.
 *   - Not available for Game Time.
 *
 *   Full Time Variable:
 *   - Select a variable to record the full time.
 *   - Leave at 0 to not use.
 *   - Result is hour + minutes (2 digits) + seconds (2 digits)
 *     - For example, Hour 16, Minute 8, Seconds 0 will yield 160800
 * 
 * ---
 * 
 * Seasons:
 * 
 *   Spring Switch:
 *   - Turns on when season is a "Spring" month.
 *   - Leave at 0 to not use.
 * 
 *   Summer Switch:
 *   - Turns on when season is a "Summer" month.
 *   - Leave at 0 to not use.
 * 
 *   Autumn Switch:
 *   - Turns on when season is a "Autumn" month.
 *   - Leave at 0 to not use.
 * 
 *   Winter Switch:
 *   - Turns on when season is a "Winter" month.
 *   - Leave at 0 to not use.
 * 
 * ---
 * 
 * Days:
 * 
 *   Weekday Switch:
 *   - Turns on when day is "Weekday". Leave at 0 to not use.
 * 
 *   Weekend Switch:
 *   - Turns on when day is "Weekend". Leave at 0 to not use.
 * 
 * ---
 * 
 * Hours:
 * 
 *   Dawn Switch:
 *   - Turns on when time is "Dawn" hours. Leave at 0 to not use.
 * 
 *   Day Switch:
 *   - Turns on when time is "Day" hours. Leave at 0 to not use.
 * 
 *   Dusk Switch:
 *   - Turns on when time is "Dusk" hours. Leave at 0 to not use.
 * 
 *   Night Switch:
 *   - Turns on when time is "Night" hours. Leave at 0 to not use.
 * 
 * ---
 *
 * ============================================================================
 * Plugin Parameters: Real Time Vocabulary Settings
 * ============================================================================
 *
 * Here are the vocabulary-related terms involving Real Time.
 *
 * ---
 * 
 * Month Names:
 * 
 *   Full Names:
 * 
 *     Month 1 to 12:
 *     - Name of this month.
 * 
 *   Abbreviations:
 * 
 *     Month 1 to 12:
 *     - Abbreviation of this month.
 * 
 * ---
 * 
 * Seasons:
 * 
 *   Spring:
 *   Summer:
 *   Autumn:
 *   Winter:
 *   - How this season is displayed.
 * 
 * ---
 * 
 * Weekday Names:
 * 
 *   Full Names:
 * 
 *     Weekday 1 to Weekday 7:
 *     - Name of this weekday.
 * 
 *   Abbreviation:
 * 
 *     Weekday 1 to Weekday 7:
 *     - Abbreviation of this weekday.
 * 
 *   Weekday Type:
 * 
 *     Weekday:
 *     Weekend:
 *     - How "Weekday/end" is displayed.
 * 
 * ---
 * 
 * Time-Related:
 * 
 *   Meridiem:
 * 
 *     Ante Meridiem:
 *     Post Meridiem:
 *     - How "Ante/Post Meridiem" is displayed.
 * 
 *   Day Cycle:
 *  
 *     Dawn:
 *     Day:
 *     Dusk:
 *     Night:
 *     - How "Dawn", "Day", "Dusk", "Night" is displayed.
 * 
 * ---
 *
 * ============================================================================
 * Plugin Parameters: Date/Time HUD Sprites
 * ============================================================================
 *
 * These settings let you adjust the HUD sprites displayed for this plugin.
 *
 * ---
 * 
 * General:
 * 
 *   Enabled?:
 *   - Enables usage of the Date/Time HUD.
 * 
 *   Show by Default:
 *   - Sets up default visibility of the Date/Time HUD.
 *   - Individual maps can be adjusted by notetags.
 * 
 *   Opacity Speed:
 *   - How fast does fade in/out work?
 *   - Lower is slower. Higher is faster.
 * 
 * ---
 * 
 * Position:
 * 
 *   Position X:
 *   - How much to position the HUD's X by.
 *   - Negative: left. Positive: right.
 * 
 *   Position Y:
 *   - How much to position the HUD's Y by.
 *   - Negative: up. Positive: down.
 * 
 * ---
 * 
 * Season Sprite:
 * 
 *   Enabled?:
 *   - Enables usage of this sprite.
 * 
 *   Opacity:
 *   - What is the default opacity for this sprite?
 *   - Use a value between 0 and 255.
 * 
 *   Anchor:
 * 
 *     Anchor X:
 *     - Anchor X value for this sprite.
 *     - 0.0 - left; 0.5 - center; 1.0 - right
 * 
 *     Anchor Y:
 *     - Anchor Y value for this sprite.
 *     - 0.0 - top; 0.5 - middle; 1.0 - bottom
 * 
 *   Offset:
 * 
 *     Offset X:
 *     - How much to offset this sprite's X by.
 *     - Negative: left. Positive: right.
 * 
 *     Offset Y:
 *     - How much to offset this sprite's Y by.
 *     - Negative: up. Positive: down.
 * 
 *   Scale:
 * 
 *     Scale X:
 *     - What is the scale used for this sprite icon's X?
 *     - 0.0 - 0%; 0.5 - 50%; 1.0 - 100%; 1.5 - 150%; 2.0 - 200%
 * 
 *     Scale Y:
 *     - What is the scale used for this sprite icon's Y?
 *     - 0.0 - 0%; 0.5 - 50%; 1.0 - 100%; 1.5 - 150%; 2.0 - 200%
 * 
 *   Icons:
 * 
 *     Spring Icon:
 *     Summer Icon:
 *     Autumn Icon:
 *     Winter Icon:
 *     - What icon is used for this months?
 *     - Ignore if there is an image equivalent.
 * 
 *   Images:
 * 
 *     Spring Image:
 *     Summer Image:
 *     Autumn Image:
 *     Winter Image:
 *     - What image is used for spring months?
 *     - Ignores any icon equivalents.
 * 
 * ---
 * 
 * DayCycle Sprite:
 * 
 *   Enabled?:
 *   - Enables usage of this sprite.
 * 
 *   Opacity:
 *   - What is the default opacity for this sprite?
 *   - Use a value between 0 and 255.
 * 
 *   Anchor:
 * 
 *     Anchor X:
 *     - Anchor X value for this sprite.
 *     - 0.0 - left; 0.5 - center; 1.0 - right
 * 
 *     Anchor Y:
 *     - Anchor Y value for this sprite.
 *     - 0.0 - top; 0.5 - middle; 1.0 - bottom
 * 
 *   Offset:
 * 
 *     Offset X:
 *     - How much to offset this sprite's X by.
 *     - Negative: left. Positive: right.
 * 
 *     Offset Y:
 *     - How much to offset this sprite's Y by.
 *     - Negative: up. Positive: down.
 * 
 *   Scale:
 * 
 *     Scale X:
 *     - What is the scale used for this sprite icon's X?
 *     - 0.0 - 0%; 0.5 - 50%; 1.0 - 100%; 1.5 - 150%; 2.0 - 200%
 * 
 *     Scale Y:
 *     - What is the scale used for this sprite icon's Y?
 *     - 0.0 - 0%; 0.5 - 50%; 1.0 - 100%; 1.5 - 150%; 2.0 - 200%
 * 
 *   Icons:
 * 
 *     Dawn Icon:
 *     Day Icon:
 *     Dusk Icon:
 *     Night Icon:
 *     - What icon is used for these day cycle hours?
 *     - Ignore if there is an image equivalent.
 * 
 *   Images:
 * 
 *     Dawn Image:
 *     Day Image:
 *     Dusk Image:
 *     Night Image:
 *     - What image is used for these day cycle hours?
 *     - Ignores any icon equivalents.
 * 
 * ---
 * 
 * Weekday Type Sprite:
 * 
 *   Enabled?:
 *   - Enables usage of this sprite.
 * 
 *   Opacity:
 *   - What is the default opacity for this sprite?
 *   - Use a value between 0 and 255.
 * 
 *   Anchor:
 * 
 *     Anchor X:
 *     - Anchor X value for this sprite.
 *     - 0.0 - left; 0.5 - center; 1.0 - right
 * 
 *     Anchor Y:
 *     - Anchor Y value for this sprite.
 *     - 0.0 - top; 0.5 - middle; 1.0 - bottom
 * 
 *   Offset:
 * 
 *     Offset X:
 *     - How much to offset this sprite's X by.
 *     - Negative: left. Positive: right.
 * 
 *     Offset Y:
 *     - How much to offset this sprite's Y by.
 *     - Negative: up. Positive: down.
 * 
 *   Scale:
 * 
 *     Scale X:
 *     - What is the scale used for this sprite icon's X?
 *     - 0.0 - 0%; 0.5 - 50%; 1.0 - 100%; 1.5 - 150%; 2.0 - 200%
 * 
 *     Scale Y:
 *     - What is the scale used for this sprite icon's Y?
 *     - 0.0 - 0%; 0.5 - 50%; 1.0 - 100%; 1.5 - 150%; 2.0 - 200%
 * 
 *   Icons:
 * 
 *     Weekday Icon:
 *     Weekend Icon:
 *     - What icon is used for weekdays?
 *     - Ignore if there is an image equivalent.
 * 
 *   Images:
 * 
 *     Weekday Image:
 *     Weekend Image:
 *     - What image is used for weekdays?
 *     - Ignores any icon equivalents.
 * 
 * ---
 * 
 * Year Sprite:
 * 
 *   Enabled?:
 *   - Enables usage of this sprite.
 * 
 *   Angle:
 *   - What is the angle used for this sprite?
 *   - Value is written in degrees.
 * 
 *   Year Format:
 *   - How is the year written when it's less than 4 digits?
 *   - %1 - Current Year
 * 
 *   Size:
 * 
 *     Width:
 *     - What is the width of this sprite in pixels?
 * 
 *     Height:
 *     - What is the height of this sprite in pixels?
 * 
 *   Anchor:
 * 
 *     Anchor X:
 *     - Anchor X value for this sprite.
 *     - 0.0 - left; 0.5 - center; 1.0 - right
 * 
 *     Anchor Y:
 *     - Anchor Y value for this sprite.
 *     - 0.0 - top; 0.5 - middle; 1.0 - bottom
 * 
 *   Offset:
 * 
 *     Offset X:
 *     - How much to offset this sprite's X by.
 *     - Negative: left. Positive: right.
 * 
 *     Offset Y:
 *     - How much to offset this sprite's Y by.
 *     - Negative: up. Positive: down.
 * 
 *   JS: Draw Text:
 *   - Code used to draw the text for this sprite.
 * 
 * ---
 * 
 * Month Sprite:
 * 
 *   Enabled?:
 *   - Enables usage of this sprite.
 * 
 *   Angle:
 *   - What is the angle used for this sprite?
 *   - Value is written in degrees.
 * 
 *   Size:
 * 
 *     Width:
 *     - What is the width of this sprite in pixels?
 * 
 *     Height:
 *     - What is the height of this sprite in pixels?
 * 
 *   Anchor:
 * 
 *     Anchor X:
 *     - Anchor X value for this sprite.
 *     - 0.0 - left; 0.5 - center; 1.0 - right
 * 
 *     Anchor Y:
 *     - Anchor Y value for this sprite.
 *     - 0.0 - top; 0.5 - middle; 1.0 - bottom
 * 
 *   Offset:
 * 
 *     Offset X:
 *     - How much to offset this sprite's X by.
 *     - Negative: left. Positive: right.
 * 
 *     Offset Y:
 *     - How much to offset this sprite's Y by.
 *     - Negative: up. Positive: down.
 * 
 *   JS: Draw Text:
 *   - Code used to draw the text for this sprite.
 * 
 * ---
 * 
 * Date Sprite:
 * 
 *   Enabled?:
 *   - Enables usage of this sprite.
 * 
 *   Angle:
 *   - What is the angle used for this sprite?
 *   - Value is written in degrees.
 * 
 *   Size:
 * 
 *     Width:
 *     - What is the width of this sprite in pixels?
 * 
 *     Height:
 *     - What is the height of this sprite in pixels?
 * 
 *   Anchor:
 * 
 *     Anchor X:
 *     - Anchor X value for this sprite.
 *     - 0.0 - left; 0.5 - center; 1.0 - right
 * 
 *     Anchor Y:
 *     - Anchor Y value for this sprite.
 *     - 0.0 - top; 0.5 - middle; 1.0 - bottom
 * 
 *   Offset:
 * 
 *     Offset X:
 *     - How much to offset this sprite's X by.
 *     - Negative: left. Positive: right.
 * 
 *     Offset Y:
 *     - How much to offset this sprite's Y by.
 *     - Negative: up. Positive: down.
 * 
 *   JS: Draw Text:
 *   - Code used to draw the text for this sprite.
 * 
 * ---
 * 
 * Weekday Sprite:
 * 
 *   Enabled?:
 *   - Enables usage of this sprite.
 * 
 *   Angle:
 *   - What is the angle used for this sprite?
 *   - Value is written in degrees.
 * 
 *   Size:
 * 
 *     Width:
 *     - What is the width of this sprite in pixels?
 * 
 *     Height:
 *     - What is the height of this sprite in pixels?
 * 
 *   Anchor:
 * 
 *     Anchor X:
 *     - Anchor X value for this sprite.
 *     - 0.0 - left; 0.5 - center; 1.0 - right
 * 
 *     Anchor Y:
 *     - Anchor Y value for this sprite.
 *     - 0.0 - top; 0.5 - middle; 1.0 - bottom
 * 
 *   Offset:
 * 
 *     Offset X:
 *     - How much to offset this sprite's X by.
 *     - Negative: left. Positive: right.
 * 
 *     Offset Y:
 *     - How much to offset this sprite's Y by.
 *     - Negative: up. Positive: down.
 * 
 *   JS: Draw Text:
 *   - Code used to draw the text for this sprite.
 * 
 * ---
 * 
 * Time Sprite:
 * 
 *   Enabled?:
 *   - Enables usage of this sprite.
 * 
 *   Angle:
 *   - What is the angle used for this sprite?
 *   - Value is written in degrees.
 * 
 *   Size:
 * 
 *     Width:
 *     - What is the width of this sprite in pixels?
 * 
 *     Height:
 *     - What is the height of this sprite in pixels?
 * 
 *   Anchor:
 * 
 *     Anchor X:
 *     - Anchor X value for this sprite.
 *     - 0.0 - left; 0.5 - center; 1.0 - right
 * 
 *     Anchor Y:
 *     - Anchor Y value for this sprite.
 *     - 0.0 - top; 0.5 - middle; 1.0 - bottom
 * 
 *   Offset:
 * 
 *     Offset X:
 *     - How much to offset this sprite's X by.
 *     - Negative: left. Positive: right.
 * 
 *     Offset Y:
 *     - How much to offset this sprite's Y by.
 *     - Negative: up. Positive: down.
 * 
 *   JS: Draw Text:
 *   - Code used to draw the text for this sprite.
 * 
 * ---
 *
 * ============================================================================
 * Plugin Parameters: Date/Time HUD Options Settings
 * ============================================================================
 *
 * Options settings for the Date & Time System.
 *
 * ---
 * 
 * Options:
 * 
 *   Add Option?:
 *   - Add the 'Date Time HUD' option to the Options menu?
 * 
 *   Adjust Window Height:
 *   - Automatically adjust the options window height?
 * 
 *   Option Name:
 *   - Command name of the option.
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
 * * Irina
 * * Arisu
 * * Olivia
 * * Yanfly
 *
 * ============================================================================
 * Changelog
 * ============================================================================
 * 
 * Version 1.07: April 20, 2026
 * * Bug Fixes!
 * ** Loading a previous save would yield any potential time changes from any
 *    action committed afterwards that weren't saved. This should be fixed now.
 *    Fix made by Arisu.
 * 
 * Version 1.06: September 18, 2025
 * * Bug Fixes!
 * ** Fixed a bug where manual game time updates made by Plugin Commands would
 *    not allow variables to update if Game Time was paused. Fix made by Arisu.
 * 
 * Version 1.05: August 14, 2025
 * * Documentation Update!
 * ** Added warning to these Plugin Parameters:
 * *** Game Time: Record to Variable(s)
 * *** Real Time: Record to Variable(s)
 * **** Does NOT overwrite automatic variables used in Plugin Parameters.
 * ** Added segment to Plugin Parameters: Game Time Variables & Switches
 * *** Changing these variables' values does not mean the Game Time will be
 *     changed in-game. These variables are just for automatically reading what
 *     the Game Time is. If you wish to change the Game Time, you will need to
 *     use the Plugin Commands "Change Date To" and "Change Time To" instead.
 * ** Added segment to Plugin Parameters: Real Time Variables & Switches
 * *** Changing these variables' values does not mean the Real Time will be
 *     changed in-game. These variables are just for automatically reading what
 *     the Real Time is. Real Time value cannot be changed by the plugin.
 * 
 * Version 1.04: November 14, 2024
 * * Bug Fixes!
 * ** Fixed a bug where turns were added to each state without using any of the
 *    notetag effects. Fix made by Olivia.
 * 
 * Version 1.03: May 16, 2024
 * * Bug Fixes!
 * ** Fixed a bug where the Winter switch would turn on during summer.
 *    Fix made by Irina.
 * 
 * Version 1.02: April 18, 2024
 * * Bug Fixes!
 * ** Fixed a bug where "Show by Default" plugin parameter did not register.
 *    Fix made by Olivia.
 * * Feature Update!
 * ** Default option state for the Date & Time HUD will be true for those not
 *    using the Options Core. Update by Olivia.
 * 
 * Version 1.01: February 15, 2024
 * * Bug Fixes!
 * ** Fixed a bug that would cause a crash when using Real Time and skip title.
 *    Fix made by Irina.
 * ** Fixed a bug where seasonal tilesets could cause a crash. Fix by Irina.
 * 
 * Version 1.00 Official Release Date: February 19, 2024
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
 * @command GameTime_ChangeDateTo
 * @text Game Time: Change Date To
 * @desc Changes the Game Time's date to a specific date.
 * Does not affect time. Does NOT affect time.
 *
 * @arg Year:eval
 * @text Year
 * @desc Changes Game Time's year to this.
 * You may use JavaScript code.
 * @default TimeManager.getYear() + 0
 *
 * @arg Month:eval
 * @text Month
 * @desc Changes Game Time's month to this.
 * You may use JavaScript code.
 * @default TimeManager.getMonth() + 0
 *
 * @arg MonthOverflow:eval
 * @text Allow Overflow?
 * @parent Month:eval
 * @type boolean
 * @on Overflow
 * @off Clamp
 * @desc If allow overflow, excess months increase year count.
 * If not, excess months are clamped to what's allowed.
 * @default true
 *
 * @arg Date:eval
 * @text Date
 * @desc Changes Game Time's date to this.
 * You may use JavaScript code. Overflow is calculated.
 * @default TimeManager.getDate() + 0
 *
 * @arg DateOverflow:eval
 * @text Allow Overflow?
 * @parent Date:eval
 * @type boolean
 * @on Overflow
 * @off Clamp
 * @desc If allow overflow, excess days increase month count.
 * If not, excess days are clamped to what's allowed.
 * @default true
 *
 * @ --------------------------------------------------------------------------
 *
 * @command GameTime_ChangeTimeTo
 * @text Game Time: Change Time To
 * @desc Changes the Game Time's time to a specific time.
 * Does not affect time. CAN affect date and weekday.
 *
 * @arg Hour:eval
 * @text Hour
 * @desc Changes Game Time's hour to this.
 * You may use JavaScript code. Excess hours changes date.
 * @default TimeManager.getHour() + 0
 *
 * @arg HourOverflow:eval
 * @text Allow Overflow?
 * @parent Hour:eval
 * @type boolean
 * @on Overflow
 * @off Clamp
 * @desc If allow overflow, excess hours increase date count.
 * If not, excess hours are clamped to what's allowed.
 * @default true
 *
 * @arg Minute:eval
 * @text Minute
 * @desc Changes Game Time's minute to this.
 * You may use JavaScript code. Overflow is calculated.
 * @default TimeManager.getMinuteRaw() + 0
 *
 * @arg MinuteOverflow:eval
 * @text Allow Overflow?
 * @parent Minute:eval
 * @type boolean
 * @on Overflow
 * @off Clamp
 * @desc If allow overflow, excess minutes increase hour count.
 * If not, excess minutes are clamped to what's allowed.
 * @default true
 *
 * @ --------------------------------------------------------------------------
 *
 * @command GameTime_PauseTimeStart
 * @text Game Time: Pause Time Start
 * @desc Pauses time from going forward while in Game Time.
 * This only pauses Game Time. Events and Timers can still move.
 *
 * @ --------------------------------------------------------------------------
 *
 * @command GameTime_PauseTimeEnd
 * @text Game Time: Pause Time End
 * @desc Allows Game Time to resume moving.
 *
 * @ --------------------------------------------------------------------------
 *
 * @command GameTime_RecordToVariables
 * @text Game Time: Record to Variable(s)
 * @desc Records game Time data to select variable(s).
 * This only records the data for this moment.
 * 
 * @arg VarCalendarType
 * @text Calendar
 * @parent Variables
 *
 * @arg VarYear:num
 * @text Year Variable
 * @parent VarCalendarType
 * @type variable
 * @desc Select a variable to record the year.
 * Leave at 0 to not use.
 * @default 0
 *
 * @arg VarMonth:num
 * @text Month Variable
 * @parent VarCalendarType
 * @type variable
 * @desc Select a variable to record the month.
 * Leave at 0 to not use.
 * @default 0
 *
 * @arg VarDate:num
 * @text Date Variable
 * @parent VarCalendarType
 * @type variable
 * @desc Select a variable to record the date.
 * Leave at 0 to not use.
 * @default 0
 *
 * @arg VarFullDate:num
 * @text Full Date Variable
 * @parent VarCalendarType
 * @type variable
 * @desc Select a variable to record the full date.
 * Leave at 0 to not use.
 * @default 0
 * 
 * @arg VarDayType
 * @text Weekday
 * @parent Variables
 *
 * @arg VarWeekday:num
 * @text Weekday Variable
 * @parent VarDayType
 * @type variable
 * @desc Select a variable to record the weekday.
 * Leave at 0 to not use.
 * @default 0
 * 
 * @arg VarTimeType
 * @text Time
 * @parent Variables
 *
 * @arg VarHour:num
 * @text Hour Variable
 * @parent VarTimeType
 * @type variable
 * @desc Select a variable to record the hour.
 * Leave at 0 to not use.
 * @default 0
 *
 * @arg VarMinute:num
 * @text Minute Variable
 * @parent VarTimeType
 * @type variable
 * @desc Select a variable to record the minute.
 * Leave at 0 to not use.
 * @default 0
 *
 * @arg VarFullTime:num
 * @text Full Time Variable
 * @parent VarTimeType
 * @type variable
 * @desc Select a variable to record the full time.
 * Leave at 0 to not use.
 * @default 0
 *
 * @ --------------------------------------------------------------------------
 *
 * @command GameTime_TimeDilation
 * @text Game Time: Time Dilation Change
 * @desc Changes how fast it takes for a minute to pass in Game Time.
 *
 * @arg msPerMinute:eval
 * @text MS Per Game Minute
 * @type number
 * @min 20
 * @desc How many milliseconds will count as a game minute?
 * 1000 milliseconds = 1 real life second.
 * @default 1000
 *
 * @ --------------------------------------------------------------------------
 *
 * @command GameTime_ClearDilation
 * @text Game Time: Time Dilation Clear
 * @desc Clears the time dilation and changes it back to default
 * settings based on Plugin Parameters.
 *
 * @ --------------------------------------------------------------------------
 *
 * @command Separator_Real
 * @text -
 * @desc -
 *
 * @ --------------------------------------------------------------------------
 *
 * @command RealTime_RecordToVariables
 * @text Real Time: Record to Variable(s)
 * @desc Records Real Time data to select variable(s).
 * This only records the data for this moment.
 * 
 * @arg VarCalendarType
 * @text Calendar
 * @parent Variables
 *
 * @arg VarYear:num
 * @text Year Variable
 * @parent VarCalendarType
 * @type variable
 * @desc Select a variable to record the year.
 * Leave at 0 to not use.
 * @default 0
 *
 * @arg VarMonth:num
 * @text Month Variable
 * @parent VarCalendarType
 * @type variable
 * @desc Select a variable to record the month.
 * Leave at 0 to not use.
 * @default 0
 *
 * @arg VarDate:num
 * @text Date Variable
 * @parent VarCalendarType
 * @type variable
 * @desc Select a variable to record the date.
 * Leave at 0 to not use.
 * @default 0
 *
 * @arg VarFullDate:num
 * @text Full Date Variable
 * @parent VarCalendarType
 * @type variable
 * @desc Select a variable to record the full date.
 * Leave at 0 to not use.
 * @default 0
 * 
 * @arg VarDayType
 * @text Weekday
 * @parent Variables
 *
 * @arg VarWeekday:num
 * @text Weekday Variable
 * @parent VarDayType
 * @type variable
 * @desc Select a variable to record the weekday.
 * Leave at 0 to not use.
 * @default 0
 * 
 * @arg VarTimeType
 * @text Time
 * @parent Variables
 *
 * @arg VarHour:num
 * @text Hour Variable
 * @parent VarTimeType
 * @type variable
 * @desc Select a variable to record the hour.
 * Leave at 0 to not use.
 * @default 0
 *
 * @arg VarMinute:num
 * @text Minute Variable
 * @parent VarTimeType
 * @type variable
 * @desc Select a variable to record the minute.
 * Leave at 0 to not use.
 * @default 0
 *
 * @arg VarSecond:num
 * @text Second Variable
 * @parent VarTimeType
 * @type variable
 * @desc Select a variable to record the second.
 * Leave at 0 to not use.
 * @default 0
 *
 * @arg VarFullTime:num
 * @text Full Time Variable
 * @parent VarTimeType
 * @type variable
 * @desc Select a variable to record the full time.
 * Leave at 0 to not use.
 * @default 0
 *
 * @ --------------------------------------------------------------------------
 *
 * @command Separator_Hud
 * @text -
 * @desc -
 *
 * @ --------------------------------------------------------------------------
 *
 * @command HudShowHide
 * @text HUD: Show/Hide
 * @desc Makes the Date & Time HUD visible or hidden.
 * Does not affect maps with forced hidden notetags.
 *
 * @arg Show:eval
 * @text Show/Hide?
 * @type boolean
 * @on Show
 * @off Hide
 * @desc Shows/hides Date & Time HUD on the map scene.
 * @default true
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
 * @param DateTimeSystem
 * @default Plugin Parameters
 *
 * @param ATTENTION
 * @default READ THE HELP FILE
 *
 * @param BreakSettings
 * @text --------------------------
 * @default ----------------------------------
 *
 * @param Defaults
 * @text Default Settings
 *
 * @param DefaultTimeType:str
 * @text Default Map Time Type
 * @parent Defaults
 * @type select
 * @option None - Time doesn't pass on most maps
 * @value none
 * @option Game - Time passes based on game rules
 * @value game
 * @option Real - Time passes based on real life
 * @value real
 * @desc What do you want to be the default time system?
 * Change per map with <Time System: x> notetag.
 * @default game
 *
 * @param DefaultTimeTone:str
 * @text Default Map Time Tone
 * @parent Defaults
 * @type boolean
 * @on Enable
 * @off Disable
 * @desc Do maps have time-based screen tones/tints?
 * Can change with <No Time Tone> or <Time Tone> notetags.
 * @default true
 * 
 * @param GameTime
 * @text Game Time Settings
 *
 * @param GameTimeGeneral:struct
 * @text General Settings
 * @parent GameTime
 * @type struct<GameTimeGeneral>
 * @desc Here are the general settings regarding Game Time.
 * @default {"Starting":"","StartYear:num":"1","StartMonth:num":"1","StartDate:num":"1","StartWeekday:num":"1","StartHour:num":"8","StartMinute:num":"0","Mechanics":"","msPerMinute:num":"1000","minutesInHour:num":"60","roundMinutesTo10:eval":"true","HoursInDay:num":"24","LeapYearCalc:func":"\"// Declare Constants\\nconst year = arguments[0];\\n\\n// Check Leap Year Rules\\nreturn (year % 400 === 0) ||\\n  ((year % 100 !== 0) && (year % 4 === 0));\"","Pause":"","PauseEventRunning:eval":"true","PauseMoveRouteForcing:eval":"true","PauseGatheringFollowers:eval":"true","PauseVehicleEntry:eval":"true","MonthStruct":"","Months:arraystruct":"[\"{\\\"Name:str\\\":\\\"Verenthilun\\\",\\\"Abbr:str\\\":\\\"VER\\\",\\\"Days:num\\\":\\\"28\\\",\\\"LeapMonth:eval\\\":\\\"false\\\",\\\"Season:str\\\":\\\"spring\\\"}\",\"{\\\"Name:str\\\":\\\"Solarnilun\\\",\\\"Abbr:str\\\":\\\"SOL\\\",\\\"Days:num\\\":\\\"28\\\",\\\"LeapMonth:eval\\\":\\\"false\\\",\\\"Season:str\\\":\\\"summer\\\"}\",\"{\\\"Name:str\\\":\\\"Auminolun\\\",\\\"Abbr:str\\\":\\\"AUM\\\",\\\"Days:num\\\":\\\"28\\\",\\\"LeapMonth:eval\\\":\\\"false\\\",\\\"Season:str\\\":\\\"autumn\\\"}\",\"{\\\"Name:str\\\":\\\"Frostalun\\\",\\\"Abbr:str\\\":\\\"FRO\\\",\\\"Days:num\\\":\\\"28\\\",\\\"LeapMonth:eval\\\":\\\"false\\\",\\\"Season:str\\\":\\\"winter\\\"}\"]","WeekdayStruct":"","Weekdays:arraystruct":"[\"{\\\"Name:str\\\":\\\"Lunara\\\",\\\"Abbr:str\\\":\\\"LUN\\\",\\\"WeekdayType:str\\\":\\\"weekday\\\"}\",\"{\\\"Name:str\\\":\\\"Tundara\\\",\\\"Abbr:str\\\":\\\"TUN\\\",\\\"WeekdayType:str\\\":\\\"weekday\\\"}\",\"{\\\"Name:str\\\":\\\"Wyrmara\\\",\\\"Abbr:str\\\":\\\"WYR\\\",\\\"WeekdayType:str\\\":\\\"weekday\\\"}\",\"{\\\"Name:str\\\":\\\"Thundra\\\",\\\"Abbr:str\\\":\\\"THU\\\",\\\"WeekdayType:str\\\":\\\"weekday\\\"}\",\"{\\\"Name:str\\\":\\\"Fyrara\\\",\\\"Abbr:str\\\":\\\"FYR\\\",\\\"WeekdayType:str\\\":\\\"weekday\\\"}\",\"{\\\"Name:str\\\":\\\"Sylphira\\\",\\\"Abbr:str\\\":\\\"SYL\\\",\\\"WeekdayType:str\\\":\\\"weekend\\\"}\",\"{\\\"Name:str\\\":\\\"Heliora\\\",\\\"Abbr:str\\\":\\\"HEL\\\",\\\"WeekdayType:str\\\":\\\"weekend\\\"}\"]","DayStruct":"","DawnHours:arraynum":"[\"4\",\"5\",\"6\"]","DayHours:arraynum":"[\"7\",\"8\",\"9\",\"10\",\"11\",\"12\",\"13\",\"14\",\"15\",\"16\",\"17\"]","DuskHours:arraynum":"[\"18\",\"19\",\"20\"]","NightHours:arraynum":"[\"21\",\"22\",\"23\",\"0\",\"1\",\"2\",\"3\"]"}
 *
 * @param GameTimeTone:arrayeval
 * @text Tone Settings
 * @parent GameTime
 * @type string[]
 * @desc What tone/tint is used for various Game Time hours?
 * Format: [Red, Green, Blue, Gray]. Starts at 0:00.
 * @default ["[-68, -68, 0, 68]","[-68, -68, 0, 68]","[-68, -68, 0, 68]","[-68, -68, 0, 68]","[-51, -51, 0, 51]","[-34, -34, 0, 34]","[-17, -17, 0, 17]","[0, 0, 0, 0]","[0, 0, 0, 0]","[0, 0, 0, 0]","[0, 0, 0, 0]","[0, 0, 0, 0]","[0, 0, 0, 0]","[0, 0, 0, 0]","[0, 0, 0, 0]","[0, 0, 0, 0]","[0, 0, 0, 0]","[0, 0, 0, 0]","[34, -17, -17, 0]","[68, -34, -34, 0]","[0, -51, -17, 34]","[-68, -68, 0, 68]","[-68, -68, 0, 68]","[-68, -68, 0, 68]"]
 *
 * @param GameTimeOverlay:arraystr
 * @text Overlay Settings
 * @parent GameTime
 * @type string[]
 * @desc What overlay is used for this hour? Starts at 0:00.
 * Format: #rrggbb. Requires VisuMZ_2_LightingEffects!
 * @default ["#2e3192","#2e3192","#2e3192","#2e3192","#404d9a","#5674b9","#aab4e8","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff","#fbca8f","#f7941d","#63a850","#2e3192","#2e3192","#2e3192"]
 *
 * @param GameTimeData:struct
 * @text Variables & Switches
 * @parent GameTime
 * @type struct<VarSw>
 * @desc Adjust the variables and switches that record data here.
 * These will be automatically updated upon time changes.
 * @default {"Variables":"","VarCalendarType":"","VarYear:num":"0","VarMonth:num":"0","VarDate:num":"0","VarDayType":"","VarWeekday:num":"0","VarTimeType":"","VarHour:num":"0","VarMinute:num":"0","VarSecond:num":"0","Switches":"","SwSeasonType":"","SwSpring:num":"0","SwSummer:num":"0","SwAutumn:num":"0","SwWinter:num":"0","SwDayType":"","SwWeekday:num":"0","SwWeekend:num":"0","SwHourType":"","SwDawn:num":"0","SwDay:num":"0","SwDusk:num":"0","SwNight:num":"0"}
 *
 * @param GameTimeVocab:struct
 * @text Vocabulary Settings
 * @parent GameTime
 * @type struct<GameTimeVocab>
 * @desc Here are the vocabulary-related terms involving Game Time.
 * @default {"MonthsSeasons":"","SeasonSpring:str":"Spring","SeasonSummer:str":"Summer","SeasonAutumn:str":"Autumn","SeasonWinter:str":"Winter","WeekdaysType":"","WeekdayName:str":"Weekday","WeekendName:str":"Weekend","Time":"","TimeMeridiem":"","TimeAM:str":"AM","TimePM:str":"PM","TimeDayCycle":"","TimeDawn:str":"Dawn","TimeDay:str":"Daytime","TimeDusk:str":"Dusk","TimeNight:str":"Nighttime"}
 * 
 * @param RealTime
 * @text Real Time Settings
 *
 * @param RealTimeGeneral:struct
 * @text General Settings
 * @parent RealTime
 * @type struct<RealTimeGeneral>
 * @desc Here are the general settings regarding Real Time.
 * @default {"Seasonal":"","SpringMonths:arraynum":"[\"3\",\"4\",\"5\"]","SummerMonths:arraynum":"[\"6\",\"7\",\"8\"]","AutumnMonths:arraynum":"[\"9\",\"10\",\"11\"]","WinterMonths:arraynum":"[\"12\",\"1\",\"2\"]","Weekday":"","Weekdays:arraynum":"[\"1\",\"2\",\"3\",\"4\",\"5\"]","Weekends:arraynum":"[\"6\",\"7\"]","DayStruct":"","DawnHours:arraynum":"[\"4\",\"5\",\"6\"]","DayHours:arraynum":"[\"7\",\"8\",\"9\",\"10\",\"11\",\"12\",\"13\",\"14\",\"15\",\"16\",\"17\"]","DuskHours:arraynum":"[\"18\",\"19\",\"20\"]","NightHours:arraynum":"[\"21\",\"22\",\"23\",\"0\",\"1\",\"2\",\"3\"]","SaveCore":"","LoadMinDiff:num":"0"}
 *
 * @param RealTimeToneOverlay:struct
 * @text Tones & Overlay Settings
 * @parent RealTime
 * @type struct<RealTimeToneOverlay>
 * @desc Adjust the tones and overlay settings to change what
 * color the screen will appear based on the time of day.
 * @default {"Tones":"","Tone0:eval":"[-68, -68, 0, 68]","Tone1:eval":"[-68, -68, 0, 68]","Tone2:eval":"[-68, -68, 0, 68]","Tone3:eval":"[-68, -68, 0, 68]","Tone4:eval":"[-51, -51, 0, 51]","Tone5:eval":"[-34, -34, 0, 34]","Tone6:eval":"[-17, -17, 0, 17]","Tone7:eval":"[0, 0, 0, 0]","Tone8:eval":"[0, 0, 0, 0]","Tone9:eval":"[0, 0, 0, 0]","Tone10:eval":"[0, 0, 0, 0]","Tone11:eval":"[0, 0, 0, 0]","Tone12:eval":"[0, 0, 0, 0]","Tone13:eval":"[0, 0, 0, 0]","Tone14:eval":"[0, 0, 0, 0]","Tone15:eval":"[0, 0, 0, 0]","Tone16:eval":"[0, 0, 0, 0]","Tone17:eval":"[0, 0, 0, 0]","Tone18:eval":"[34, -17, -17, 0]","Tone19:eval":"[68, -34, -34, 0]","Tone20:eval":"[0, -51, -17, 34]","Tone21:eval":"[-68, -68, 0, 68]","Tone22:eval":"[-68, -68, 0, 68]","Tone23:eval":"[-68, -68, 0, 68]","Overlays":"","OverlaysReq":"VisuMZ_2_LightingEffects","Overlay0:str":"#2e3192","Overlay1:str":"#2e3192","Overlay2:str":"#2e3192","Overlay3:str":"#2e3192","Overlay4:str":"#404d9a","Overlay5:str":"#5674b9","Overlay6:str":"#aab4e8","Overlay7:str":"#ffffff","Overlay8:str":"#ffffff","Overlay9:str":"#ffffff","Overlay10:str":"#ffffff","Overlay11:str":"#ffffff","Overlay12:str":"#ffffff","Overlay13:str":"#ffffff","Overlay14:str":"#ffffff","Overlay15:str":"#ffffff","Overlay16:str":"#ffffff","Overlay17:str":"#ffffff","Overlay18:str":"#fbca8f","Overlay19:str":"#f7941d","Overlay20:str":"#63a850","Overlay21:str":"#2e3192","Overlay22:str":"#2e3192","Overlay23:str":"#2e3192"}
 *
 * @param RealTimeData:struct
 * @text Variables & Switches
 * @parent RealTime
 * @type struct<VarSw>
 * @desc Adjust the variables and switches that record data here.
 * These will be automatically updated upon time changes.
 * @default {"Variables":"","VarCalendarType":"","VarYear:num":"0","VarMonth:num":"0","VarDate:num":"0","VarDayType":"","VarWeekday:num":"0","VarTimeType":"","VarHour:num":"0","VarMinute:num":"0","VarSecond:num":"0","Switches":"","SwSeasonType":"","SwSpring:num":"0","SwSummer:num":"0","SwAutumn:num":"0","SwWinter:num":"0","SwDayType":"","SwWeekday:num":"0","SwWeekend:num":"0","SwHourType":"","SwDawn:num":"0","SwDay:num":"0","SwDusk:num":"0","SwNight:num":"0"}
 *
 * @param RealTimeVocab:struct
 * @text Vocabulary Settings
 * @parent RealTime
 * @type struct<RealTimeVocab>
 * @desc Here are the vocabulary-related terms involving Real Time.
 * @default {"Months":"","MonthsFull":"","MonthFull1:str":"January","MonthFull2:str":"February","MonthFull3:str":"March","MonthFull4:str":"April","MonthFull5:str":"May","MonthFull6:str":"June","MonthFull7:str":"July","MonthFull8:str":"August","MonthFull9:str":"September","MonthFull10:str":"October","MonthFull11:str":"November","MonthFull12:str":"December","MonthsAbbr":"","MonthAbbr1:str":"JAN","MonthAbbr2:str":"FEB","MonthAbbr3:str":"MAR","MonthAbbr4:str":"APR","MonthAbbr5:str":"MAY","MonthAbbr6:str":"JUN","MonthAbbr7:str":"JUL","MonthAbbr8:str":"AUG","MonthAbbr9:str":"SEP","MonthAbbr10:str":"OCT","MonthAbbr11:str":"NOV","MonthAbbr12:str":"DEC","MonthsSeasons":"","SeasonSpring:str":"Spring","SeasonSummer:str":"Summer","SeasonAutumn:str":"Autumn","SeasonWinter:str":"Winter","Weekdays":"","WeekdaysFull":"","WeekdayFull1:str":"Monday","WeekdayFull2:str":"Tuesday","WeekdayFull3:str":"Wednesday","WeekdayFull4:str":"Thursday","WeekdayFull5:str":"Friday","WeekdayFull6:str":"Saturday","WeekdayFull7:str":"Sunday","WeekdaysAbbr":"","WeekdayAbbr1:str":"MON","WeekdayAbbr2:str":"TUE","WeekdayAbbr3:str":"WED","WeekdayAbbr4:str":"THU","WeekdayAbbr5:str":"FRI","WeekdayAbbr6:str":"SAT","WeekdayAbbr7:str":"SUN","WeekdaysType":"","WeekdayName:str":"Weekday","WeekendName:str":"Weekend","Time":"","TimeMeridiem":"","TimeAM:str":"AM","TimePM:str":"PM","TimeDayCycle":"","TimeDawn:str":"Dawn","TimeDay:str":"Daytime","TimeDusk:str":"Dusk","TimeNight:str":"Nighttime"}
 * 
 * @param HUD
 * @text Date/Time HUD
 *
 * @param HudSprite:struct
 * @text HUD Sprites
 * @type struct<HudSprite>
 * @parent HUD
 * @desc These settings let you adjust the HUD sprites displayed for this plugin.
 * @default {"General":"","Enable:eval":"true","Show:eval":"true","OpacitySpeed:num":"16","Position":"","PositionX:num":"+0","PositionY:num":"+0","Season":"","SeasonEnable:eval":"true","SeasonOpacity:num":"128","SeasonAnchor":"","SeasonAnchorX:num":"0.5","SeasonAnchorY:num":"0.5","SeasonOffset":"","SeasonOffsetX:num":"+48","SeasonOffsetY:num":"+48","SeasonScale":"","SeasonScaleX:num":"3.0","SeasonScaleY:num":"3.0","SeasonIcons":"","SeasonIconSpring:num":"69","SeasonIconSummer:num":"70","SeasonIconAutumn:num":"68","SeasonIconWinter:num":"65","SeasonImages":"","SeasonImageSpring:str":"","SeasonImageSummer:str":"","SeasonImageAutumn:str":"","SeasonImageWinter:str":"","DayCycle":"","DayCycleEnable:eval":"true","DayCycleOpacity:num":"128","DayCycleAnchor":"","DayCycleAnchorX:num":"0.5","DayCycleAnchorY:num":"0.5","DayCycleOffset":"","DayCycleOffsetX:num":"+144","DayCycleOffsetY:num":"+48","DayCycleScale":"","DayCycleScaleX:num":"3.0","DayCycleScaleY:num":"3.0","DayCycleIcons":"","DayCycleIconDawn:num":"73","DayCycleIconDay:num":"87","DayCycleIconDusk:num":"74","DayCycleIconNight:num":"88","DayCycleImages":"","DayCycleImageDawn:str":"","DayCycleImageDay:str":"","DayCycleImageDusk:str":"","DayCycleImageNight:str":"","WeekType":"","WeekTypeEnable:eval":"true","WeekTypeOpacity:num":"128","WeekTypeAnchor":"","WeekTypeAnchorX:num":"0.5","WeekTypeAnchorY:num":"0.5","WeekTypeOffset":"","WeekTypeOffsetX:num":"+240","WeekTypeOffsetY:num":"+48","WeekTypeScale":"","WeekTypeScaleX:num":"3.0","WeekTypeScaleY:num":"3.0","WeekTypeIcons":"","WeekTypeIconWeekday:num":"75","WeekTypeIconWeekend:num":"84","WeekTypeImages":"","WeekTypeImageWeekday:str":"","WeekTypeImageWeekend:str":"","Year":"","YearEnable:eval":"true","YearAngle:num":"+15","YearFmt:str":"Year %1","YearSize":"","YearSizeWidth:num":"200","YearSizeHeight:num":"80","YearAnchor":"","YearAnchorX:num":"0.5","YearAnchorY:num":"0.5","YearOffset":"","YearOffsetX:num":"+48","YearOffsetY:num":"+30","Year_DrawText_JS:func":"\"// Declare Constants\\nconst bitmap = arguments[0];\\nconst year = TimeManager.getYear();\\nlet text = String(year);\\nif (text.length < 4) {\\n    const fmt = TextManager.DATE_TIME_SYSTEM.yearFmt;\\n    text = fmt.format(year);\\n}\\n\\n// Change Font Settings\\nbitmap.fontFace = 'Times New Roman';\\nbitmap.fontSize = 32;\\nbitmap.outlineWidth = 5;\\nbitmap.outlineColor = 'rgba(0, 0, 0, 0.8)';\\n\\n// Draw Text\\nbitmap.drawText(text, 0, 0, bitmap.width, bitmap.height, 'center');\"","Month":"","MonthEnable:eval":"true","MonthAngle:num":"+0","MonthSize":"","MonthSizeWidth:num":"200","MonthSizeHeight:num":"80","MonthAnchor":"","MonthAnchorX:num":"0.5","MonthAnchorY:num":"0.5","MonthOffset":"","MonthOffsetX:num":"+125","MonthOffsetY:num":"+20","Month_DrawText_JS:func":"\"// Declare Constants\\nconst bitmap = arguments[0];\\nconst monthID = TimeManager.getMonth();\\nconst monthName = TextManager.getMonthName(monthID);\\nconst monthAbbr = TextManager.getMonthAbbr(monthID);\\n\\n// Change Font Settings\\nbitmap.fontFace = 'Times New Roman';\\nbitmap.fontSize = 24;\\nbitmap.outlineWidth = 5;\\nbitmap.outlineColor = 'rgba(0, 0, 0, 0.8)';\\n\\n// Draw Text\\nbitmap.drawText(monthAbbr, 0, 0, bitmap.width, bitmap.height, 'center');\"","Date":"","DateEnable:eval":"true","DateAngle:num":"+0","DateSize":"","DateSizeWidth:num":"200","DateSizeHeight:num":"80","DateAnchor":"","DateAnchorX:num":"0.5","DateAnchorY:num":"0.5","DateOffset":"","DateOffsetX:num":"+175","DateOffsetY:num":"+20","Date_DrawText_JS:func":"\"// Declare Constants\\nconst bitmap = arguments[0];\\nconst date = TimeManager.getDate();\\n\\n// Change Font Settings\\nbitmap.fontFace = 'Times New Roman';\\nbitmap.fontSize = 36;\\nbitmap.outlineWidth = 5;\\nbitmap.outlineColor = 'rgba(0, 0, 0, 0.8)';\\n\\n// Draw Text\\nbitmap.drawText(date, 0, 0, bitmap.width, bitmap.height, 'center');\"","Weekday":"","WeekdayEnable:eval":"true","WeekdayAngle:num":"-15","WeekdaySize":"","WeekdaySizeWidth:num":"200","WeekdaySizeHeight:num":"80","WeekdayAnchor":"","WeekdayAnchorX:num":"0.5","WeekdayAnchorY:num":"0.5","WeekdayOffset":"","WeekdayOffsetX:num":"+240","WeekdayOffsetY:num":"+30","Weekday_DrawText_JS:func":"\"// Declare Constants\\nconst bitmap = arguments[0];\\nconst weekdayID = TimeManager.getWeekday();\\nconst weekdayName = TextManager.getWeekdayName(weekdayID);\\nconst weekdayAbbr = TextManager.getWeekdayAbbr(weekdayID);\\n\\n// Change Font Settings\\nbitmap.fontFace = 'Times New Roman';\\nbitmap.fontSize = 32;\\nbitmap.outlineWidth = 5;\\nbitmap.outlineColor = 'rgba(0, 0, 0, 0.8)';\\n\\n// Draw Text\\nbitmap.drawText(weekdayAbbr, 0, 0, bitmap.width, bitmap.height, 'center');\"","Time":"","TimeEnable:eval":"true","TimeAngle:num":"+0","TimeSize":"","TimeSizeWidth:num":"200","TimeSizeHeight:num":"80","TimeAnchor":"","TimeAnchorX:num":"0.5","TimeAnchorY:num":"0.5","TimeOffset":"","TimeOffsetX:num":"+144","TimeOffsetY:num":"+60","Time_DrawText_JS:func":"\"// Declare Constants\\nconst bitmap = arguments[0];\\nconst hour = TimeManager.getHour();\\nconst hourMilitary = TextManager.getMilitaryHour(hour);\\nconst hourMeridiem = TextManager.getMeridiemHour(hour);\\nconst minute = TimeManager.getMinute().padZero(2);\\nconst meridiem = TextManager.getMeridiemForHour(hour);\\n\\n// Determine Time\\nlet time = '%1:%2'.format(hourMeridiem, minute);;\\ntime += ' ' + meridiem;\\n\\n// Change Font Settings\\nbitmap.fontFace = 'Times New Roman';\\nbitmap.fontSize = 40;\\nbitmap.outlineWidth = 6;\\nbitmap.outlineColor = 'rgba(0, 0, 0, 0.8)';\\n\\n// Draw Text\\nbitmap.drawText(time, 0, 0, bitmap.width, bitmap.height, 'center');\""}
 * 
 * @param Options:struct
 * @text Options Settings
 * @type struct<Options>
 * @parent HUD
 * @desc Options settings for the Date & Time System.
 * @default {"Options":"","AddOption:eval":"true","AdjustRect:eval":"true","Name:str":"Show Date & Time"}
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
/* ----------------------------------------------------------------------------
 * Game Time General Settings
 * ----------------------------------------------------------------------------
 */
/*~struct~GameTimeGeneral:
 *
 * @param Starting
 * @text Starting Data
 *
 * @param StartYear:num
 * @text Start Year
 * @parent Starting
 * @type number
 * @min 1
 * @desc What is the number of the starting year?
 * @default 1
 *
 * @param StartMonth:num
 * @text Start Month
 * @parent Starting
 * @type number
 * @min 1
 * @desc What is the number of the starting month?
 * @default 1
 *
 * @param StartDate:num
 * @text Start Date
 * @parent Starting
 * @type number
 * @min 1
 * @desc What is the number of the starting date?
 * @default 1
 *
 * @param StartWeekday:num
 * @text Start Weekday
 * @parent Starting
 * @type number
 * @min 1
 * @desc What is the number of the starting weekday?
 * @default 1
 *
 * @param StartHour:num
 * @text Start Hour
 * @parent Starting
 * @type number
 * @desc What is the number of the starting hour?
 * @default 8
 *
 * @param StartMinute:num
 * @text Start Minute
 * @parent Starting
 * @type number
 * @desc What is the number of the starting minute?
 * @default 0
 *
 * @param Mechanics
 * @text Game Time Mechanics
 *
 * @param msPerMinute:num
 * @text MS Per Game Minute
 * @parent Mechanics
 * @type number
 * @min 20
 * @desc How many milliseconds will count as a game minute?
 * 1000 milliseconds = 1 real life second.
 * @default 1000
 *
 * @param minutesInHour:num
 * @text Minutes in an Hour
 * @parent Mechanics
 * @type number
 * @min 1
 * @desc How many minutes are there in an hour?
 * This is for Game Time only.
 * @default 60
 * 
 * @param roundMinutesTo10:eval
 * @text Round Minutes to 10s
 * @parent minutesInHour:num
 * @type boolean
 * @on Round
 * @off Don't Round
 * @desc Rounds the displayed minutes to 10's so they only
 * visually update every 10 Game Time minutes.
 * @default true
 *
 * @param HoursInDay:num
 * @text Hours in a Day
 * @parent Mechanics
 * @type number
 * @min 1
 * @desc How many hours are there in a day?
 * This is for Game Time only.
 * @default 24
 *
 * @param LeapYearCalc:func
 * @text JS: Check Leap Year
 * @parent Mechanics
 * @type note
 * @desc Code used to determine how a year is considered a leap year.
 * @default "// Declare Constants\nconst year = arguments[0];\n\n// Check Leap Year Rules\nreturn (year % 400 === 0) ||\n  ((year % 100 !== 0) && (year % 4 === 0));"
 * 
 * @param Pause
 * @text Pause Conditions
 * 
 * @param PauseEventRunning:eval
 * @text If Event Running
 * @parent Pause
 * @type boolean
 * @on Pause
 * @off Don't Pause
 * @desc Pauses Game Time update if an event is running?
 * Doesn't apply to Parallels. Applies to Autorun.
 * @default true
 * 
 * @param PauseMoveRouteForcing:eval
 * @text If Forced Player Move
 * @parent Pause
 * @type boolean
 * @on Pause
 * @off Don't Pause
 * @desc Pauses Game Time update if player movement is forced?
 * Doesn't apply to Parallels. Applies to Autorun.
 * @default true
 * 
 * @param PauseGatheringFollowers:eval
 * @text If Gather Followers
 * @parent Pause
 * @type boolean
 * @on Pause
 * @off Don't Pause
 * @desc Pauses Game Time update if followers are gathering?
 * Doesn't apply to Parallels. Applies to Autorun.
 * @default true
 * 
 * @param PauseVehicleEntry:eval
 * @text If Vehicle Entry/Exit
 * @parent Pause
 * @type boolean
 * @on Pause
 * @off Don't Pause
 * @desc Pauses Game Time update if followers are gathering?
 * Doesn't apply to Parallels. Applies to Autorun.
 * @default true
 *
 * @param MonthStruct
 * @text Month Structure
 *
 * @param Months:arraystruct
 * @text List of Months
 * @parent MonthStruct
 * @type struct<GameTimeMonth>[]
 * @desc Here, adjust the in-game months for Game Time.
 * Months will occur in the order they're in.
 * @default ["{\"Name:str\":\"Verenthilun\",\"Abbr:str\":\"VER\",\"Days:num\":\"28\",\"LeapMonth:eval\":\"false\",\"Season:str\":\"spring\"}","{\"Name:str\":\"Solarnilun\",\"Abbr:str\":\"SOL\",\"Days:num\":\"28\",\"LeapMonth:eval\":\"false\",\"Season:str\":\"summer\"}","{\"Name:str\":\"Auminolun\",\"Abbr:str\":\"AUM\",\"Days:num\":\"28\",\"LeapMonth:eval\":\"false\",\"Season:str\":\"autumn\"}","{\"Name:str\":\"Frostalun\",\"Abbr:str\":\"FRO\",\"Days:num\":\"28\",\"LeapMonth:eval\":\"false\",\"Season:str\":\"winter\"}"]
 *
 * @param WeekdayStruct
 * @text Weekday Structure
 *
 * @param Weekdays:arraystruct
 * @text List of Weekdays
 * @parent WeekdayStruct
 * @type struct<GameTimeWeekday>[]
 * @desc Here, adjust the in-game weekdays for Game Time.
 * Weekdays will occur in the order they're in.
 * @default ["{\"Name:str\":\"Lunara\",\"Abbr:str\":\"LUN\",\"WeekdayType:str\":\"weekday\"}","{\"Name:str\":\"Tundara\",\"Abbr:str\":\"TUN\",\"WeekdayType:str\":\"weekday\"}","{\"Name:str\":\"Wyrmara\",\"Abbr:str\":\"WYR\",\"WeekdayType:str\":\"weekday\"}","{\"Name:str\":\"Thundra\",\"Abbr:str\":\"THU\",\"WeekdayType:str\":\"weekday\"}","{\"Name:str\":\"Fyrara\",\"Abbr:str\":\"FYR\",\"WeekdayType:str\":\"weekday\"}","{\"Name:str\":\"Sylphira\",\"Abbr:str\":\"SYL\",\"WeekdayType:str\":\"weekend\"}","{\"Name:str\":\"Heliora\",\"Abbr:str\":\"HEL\",\"WeekdayType:str\":\"weekend\"}"]
 *
 * @param DayStruct
 * @text Day Structure
 *
 * @param DawnHours:arraynum
 * @text Dawn Hours
 * @parent DayStruct
 * @type number[]
 * @min 0
 * @max 23
 * @desc What hours are considered "Dawn" hours?
 * This is for Game Time only.
 * @default ["4","5","6"]
 *
 * @param DayHours:arraynum
 * @text Day Hours
 * @parent DayStruct
 * @type number[]
 * @min 0
 * @max 23
 * @desc What hours are considered "Day" hours?
 * This is for Game Time only.
 * @default ["7","8","9","10","11","12","13","14","15","16","17"]
 *
 * @param DuskHours:arraynum
 * @text Dusk Hours
 * @parent DayStruct
 * @type number[]
 * @min 0
 * @max 23
 * @desc What hours are considered "Dusk" hours?
 * This is for Game Time only.
 * @default ["18","19","20"]
 *
 * @param NightHours:arraynum
 * @text Night Hours
 * @parent DayStruct
 * @type number[]
 * @min 0
 * @max 23
 * @desc What hours are considered "Night" hours?
 * This is for Game Time only.
 * @default ["21","22","23","0","1","2","3"]
 *
 */
/* ----------------------------------------------------------------------------
 * Game Time Month Settings
 * ----------------------------------------------------------------------------
 */
/*~struct~GameTimeMonth:
 *
 * @param Name:str
 * @text Name
 * @desc What is the name of the month?
 * @default Untitled
 *
 * @param Abbr:str
 * @text Abbreviation
 * @parent Name:str
 * @desc What is the abbreviation of this month?
 * @default UNT
 *
 * @param Days:num
 * @text Total Days
 * @type num
 * @min 1
 * @desc How many days are there in this month?
 * @default 28
 *
 * @param LeapMonth:eval
 * @text Leap Month?
 * @parent Days:num
 * @type boolean
 * @on Leap Month
 * @off Not Leap Month
 * @desc Is this month a leap month?
 * It'll get an extra day each leap year.
 * @default false
 *
 * @param Season:str
 * @text Season
 * @type select
 * @option spring
 * @option summer
 * @option autumn
 * @option winter
 * @desc What season is this month a part of?
 * @default spring
 *
 */
/* ----------------------------------------------------------------------------
 * Game Time Weekdays Settings
 * ----------------------------------------------------------------------------
 */
/*~struct~GameTimeWeekday:
 *
 * @param Name:str
 * @text Name
 * @desc What is the name of this weekday?
 * @default Untitled
 *
 * @param Abbr:str
 * @text Abbreviation
 * @parent Name:str
 * @desc What is the abbreviation of this weekday?
 * @default UNT
 *
 * @param WeekdayType:str
 * @text Weekday Type
 * @type select
 * @option weekday
 * @option weekend
 * @desc Is this day part of the weekdays or weekend?
 * @default weekday
 *
 */
/* ----------------------------------------------------------------------------
 * Game Time Vocab Settings
 * ----------------------------------------------------------------------------
 */
/*~struct~GameTimeVocab:
 * 
 * @param MonthsSeasons
 * @text Seasons
 *
 * @param SeasonSpring:str
 * @text Spring
 * @parent MonthsSeasons
 * @desc How "Spring" is displayed.
 * @default Spring
 *
 * @param SeasonSummer:str
 * @text Summer
 * @parent MonthsSeasons
 * @desc How "Summer" is displayed.
 * @default Summer
 *
 * @param SeasonAutumn:str
 * @text Autumn
 * @parent MonthsSeasons
 * @desc How "Autumn" is displayed.
 * @default Autumn
 *
 * @param SeasonWinter:str
 * @text Winter
 * @parent MonthsSeasons
 * @desc How "Winter" is displayed.
 * @default Winter
 * 
 * @param WeekdaysType
 * @text Weekday Type
 *
 * @param WeekdayName:str
 * @text Weekday
 * @parent WeekdaysType
 * @desc How "Weekday" is displayed.
 * @default Weekday
 *
 * @param WeekendName:str
 * @text Weekend
 * @parent WeekdaysType
 * @desc how "Weekend" is displayed.
 * @default Weekend
 *
 * @param Time
 * @text Time-Related
 *
 * @param TimeMeridiem
 * @text Meridiem
 * @parent Time
 *
 * @param TimeAM:str
 * @text Ante Meridiem
 * @parent TimeMeridiem
 * @desc How "Ante Meridiem" is displayed.
 * @default AM
 *
 * @param TimePM:str
 * @text Post Meridiem
 * @parent TimeMeridiem
 * @desc How "Post Meridiem" is displayed.
 * @default PM
 *
 * @param TimeDayCycle
 * @text Day Cycle
 * @parent Time
 *
 * @param TimeDawn:str
 * @text Dawn
 * @parent TimeDayCycle
 * @desc How "Dawn" is displayed.
 * @default Dawn
 *
 * @param TimeDay:str
 * @text Day
 * @parent TimeDayCycle
 * @desc How "Day" is displayed.
 * @default Daytime
 *
 * @param TimeDusk:str
 * @text Dusk
 * @parent TimeDayCycle
 * @desc How "Dusk" is displayed.
 * @default Dusk
 *
 * @param TimeNight:str
 * @text Night
 * @parent TimeDayCycle
 * @desc How "Night" is displayed.
 * @default Nighttime
 *
 */
/* ----------------------------------------------------------------------------
 * Real Time General Settings
 * ----------------------------------------------------------------------------
 */
/*~struct~RealTimeGeneral:
 *
 * @param Seasonal
 * @text Seasonal Months
 *
 * @param SpringMonths:arraynum
 * @text Spring Months
 * @parent Seasonal
 * @type number[]
 * @min 1
 * @max 12
 * @desc Which Real Time months are Spring months for this game?
 * @default ["3","4","5"]
 *
 * @param SummerMonths:arraynum
 * @text Summer Months
 * @parent Seasonal
 * @type number[]
 * @min 1
 * @max 12
 * @desc Which Real Time months are Summer months for this game?
 * @default ["6","7","8"]
 *
 * @param AutumnMonths:arraynum
 * @text Autumn Months
 * @parent Seasonal
 * @type number[]
 * @min 1
 * @max 12
 * @desc Which Real Time months are Autumn months for this game?
 * @default ["9","10","11"]
 *
 * @param WinterMonths:arraynum
 * @text Winter Months
 * @parent Seasonal
 * @type number[]
 * @min 1
 * @max 12
 * @desc Which Real Time months are Winter months for this game?
 * @default ["12","1","2"]
 *
 * @param Weekday
 * @text Week Structure
 *
 * @param Weekdays:arraynum
 * @text Weekdays
 * @parent Weekday
 * @type number[]
 * @min 1
 * @max 7
 * @desc Which Real Time weekdays are considered "Weekdays"?
 * @default ["1","2","3","4","5"]
 *
 * @param Weekends:arraynum
 * @text Weekends
 * @parent Weekday
 * @type number[]
 * @min 1
 * @max 7
 * @desc Which Real Time weekdays are considered "Weekends"?
 * @default ["6","7"]
 *
 * @param DayStruct
 * @text Day Structure
 *
 * @param DawnHours:arraynum
 * @text Dawn Hours
 * @parent DayStruct
 * @type number[]
 * @min 0
 * @max 23
 * @desc What hours are considered "Dawn" hours?
 * Use military time.
 * @default ["4","5","6"]
 *
 * @param DayHours:arraynum
 * @text Day Hours
 * @parent DayStruct
 * @type number[]
 * @min 0
 * @max 23
 * @desc What hours are considered "Day" hours?
 * Use military time.
 * @default ["7","8","9","10","11","12","13","14","15","16","17"]
 *
 * @param DuskHours:arraynum
 * @text Dusk Hours
 * @parent DayStruct
 * @type number[]
 * @min 0
 * @max 23
 * @desc What hours are considered "Dusk" hours?
 * Use military time.
 * @default ["18","19","20"]
 *
 * @param NightHours:arraynum
 * @text Night Hours
 * @parent DayStruct
 * @type number[]
 * @min 0
 * @max 23
 * @desc What hours are considered "Night" hours?
 * Use military time.
 * @default ["21","22","23","0","1","2","3"]
 *
 * @param SaveCore
 * @text VisuMZ_1_SaveCore
 *
 * @param LoadMinDiff:num
 * @text Difference Variable
 * @parent SaveCore
 * @type variable
 * @desc Select a variable that records the time difference from
 * the last save game and the current load game in minutes.
 * @default 0
 *
 */
/* ----------------------------------------------------------------------------
 * Real Time Tone/Overlay Settings
 * ----------------------------------------------------------------------------
 */
/*~struct~RealTimeToneOverlay:
 *
 * @param Tones
 * @text Screen Tones/Tints
 *
 * @param Tone0:eval
 * @text 00:00 / 12 AM
 * @parent Tones
 * @desc What tone/tint is used for this hour?
 * Format: [Red, Green, Blue, Gray]
 * @default [-68, -68, 0, 68]
 *
 * @param Tone1:eval
 * @text 01:00 / 1 AM
 * @parent Tones
 * @desc What tone/tint is used for this hour?
 * Format: [Red, Green, Blue, Gray]
 * @default [-68, -68, 0, 68]
 *
 * @param Tone2:eval
 * @text 02:00 / 2 AM
 * @parent Tones
 * @desc What tone/tint is used for this hour?
 * Format: [Red, Green, Blue, Gray]
 * @default [-68, -68, 0, 68]
 *
 * @param Tone3:eval
 * @text 03:00 / 3 AM
 * @parent Tones
 * @desc What tone/tint is used for this hour?
 * Format: [Red, Green, Blue, Gray]
 * @default [-68, -68, 0, 68]
 *
 * @param Tone4:eval
 * @text 04:00 / 4 AM
 * @parent Tones
 * @desc What tone/tint is used for this hour?
 * Format: [Red, Green, Blue, Gray]
 * @default [-51, -51, 0, 51]
 *
 * @param Tone5:eval
 * @text 05:00 / 5 AM
 * @parent Tones
 * @desc What tone/tint is used for this hour?
 * Format: [Red, Green, Blue, Gray]
 * @default [-34, -34, 0, 34]
 *
 * @param Tone6:eval
 * @text 06:00 / 6 AM
 * @parent Tones
 * @desc What tone/tint is used for this hour?
 * Format: [Red, Green, Blue, Gray]
 * @default [-17, -17, 0, 17]
 *
 * @param Tone7:eval
 * @text 07:00 / 7 AM
 * @parent Tones
 * @desc What tone/tint is used for this hour?
 * Format: [Red, Green, Blue, Gray]
 * @default [0, 0, 0, 0]
 *
 * @param Tone8:eval
 * @text 08:00 / 8 AM
 * @parent Tones
 * @desc What tone/tint is used for this hour?
 * Format: [Red, Green, Blue, Gray]
 * @default [0, 0, 0, 0]
 *
 * @param Tone9:eval
 * @text 09:00 / 9 AM
 * @parent Tones
 * @desc What tone/tint is used for this hour?
 * Format: [Red, Green, Blue, Gray]
 * @default [0, 0, 0, 0]
 *
 * @param Tone10:eval
 * @text 10:00 / 10 AM
 * @parent Tones
 * @desc What tone/tint is used for this hour?
 * Format: [Red, Green, Blue, Gray]
 * @default [0, 0, 0, 0]
 *
 * @param Tone11:eval
 * @text 11:00 / 11 AM
 * @parent Tones
 * @desc What tone/tint is used for this hour?
 * Format: [Red, Green, Blue, Gray]
 * @default [0, 0, 0, 0]
 *
 * @param Tone12:eval
 * @text 12:00 / 12 PM
 * @parent Tones
 * @desc What tone/tint is used for this hour?
 * Format: [Red, Green, Blue, Gray]
 * @default [0, 0, 0, 0]
 *
 * @param Tone13:eval
 * @text 13:00 / 1 PM
 * @parent Tones
 * @desc What tone/tint is used for this hour?
 * Format: [Red, Green, Blue, Gray]
 * @default [0, 0, 0, 0]
 *
 * @param Tone14:eval
 * @text 14:00 / 2 PM
 * @parent Tones
 * @desc What tone/tint is used for this hour?
 * Format: [Red, Green, Blue, Gray]
 * @default [0, 0, 0, 0]
 *
 * @param Tone15:eval
 * @text 15:00 / 3 PM
 * @parent Tones
 * @desc What tone/tint is used for this hour?
 * Format: [Red, Green, Blue, Gray]
 * @default [0, 0, 0, 0]
 *
 * @param Tone16:eval
 * @text 16:00 / 4 PM
 * @parent Tones
 * @desc What tone/tint is used for this hour?
 * Format: [Red, Green, Blue, Gray]
 * @default [0, 0, 0, 0]
 *
 * @param Tone17:eval
 * @text 17:00 / 5 PM
 * @parent Tones
 * @desc What tone/tint is used for this hour?
 * Format: [Red, Green, Blue, Gray]
 * @default [0, 0, 0, 0]
 *
 * @param Tone18:eval
 * @text 18:00 / 6 PM
 * @parent Tones
 * @desc What tone/tint is used for this hour?
 * Format: [Red, Green, Blue, Gray]
 * @default [34, -17, -17, 0]
 *
 * @param Tone19:eval
 * @text 19:00 / 7 PM
 * @parent Tones
 * @desc What tone/tint is used for this hour?
 * Format: [Red, Green, Blue, Gray]
 * @default [68, -34, -34, 0]
 *
 * @param Tone20:eval
 * @text 20:00 / 8 PM
 * @parent Tones
 * @desc What tone/tint is used for this hour?
 * Format: [Red, Green, Blue, Gray]
 * @default [0, -51, -17, 34]
 *
 * @param Tone21:eval
 * @text 21:00 / 9 PM
 * @parent Tones
 * @desc What tone/tint is used for this hour?
 * Format: [Red, Green, Blue, Gray]
 * @default [-68, -68, 0, 68]
 *
 * @param Tone22:eval
 * @text 22:00 / 10 PM
 * @parent Tones
 * @desc What tone/tint is used for this hour?
 * Format: [Red, Green, Blue, Gray]
 * @default [-68, -68, 0, 68]
 *
 * @param Tone23:eval
 * @text 23:00 / 11 PM
 * @parent Tones
 * @desc What tone/tint is used for this hour?
 * Format: [Red, Green, Blue, Gray]
 * @default [-68, -68, 0, 68]
 *
 * @param Overlays
 * @text Screen Overlay
 *
 * @param OverlaysReq
 * @text Requires
 * @parent Overlays
 * @default VisuMZ_2_LightingEffects
 *
 * @param Overlay0:str
 * @text 00:00 / 12 AM
 * @parent Overlays
 * @desc What overlay is used for this hour?
 * Format: #rrggbb. Requires VisuMZ_2_LightingEffects!
 * @default #2e3192
 *
 * @param Overlay1:str
 * @text 01:00 / 1 AM
 * @parent Overlays
 * @desc What overlay is used for this hour?
 * Format: #rrggbb. Requires VisuMZ_2_LightingEffects!
 * @default #2e3192
 *
 * @param Overlay2:str
 * @text 02:00 / 2 AM
 * @parent Overlays
 * @desc What overlay is used for this hour?
 * Format: #rrggbb. Requires VisuMZ_2_LightingEffects!
 * @default #2e3192
 *
 * @param Overlay3:str
 * @text 03:00 / 3 AM
 * @parent Overlays
 * @desc What overlay is used for this hour?
 * Format: #rrggbb. Requires VisuMZ_2_LightingEffects!
 * @default #2e3192
 *
 * @param Overlay4:str
 * @text 04:00 / 4 AM
 * @parent Overlays
 * @desc What overlay is used for this hour?
 * Format: #rrggbb. Requires VisuMZ_2_LightingEffects!
 * @default #404d9a
 *
 * @param Overlay5:str
 * @text 05:00 / 5 AM
 * @parent Overlays
 * @desc What overlay is used for this hour?
 * Format: #rrggbb. Requires VisuMZ_2_LightingEffects!
 * @default #5674b9
 *
 * @param Overlay6:str
 * @text 06:00 / 6 AM
 * @parent Overlays
 * @desc What overlay is used for this hour?
 * Format: #rrggbb. Requires VisuMZ_2_LightingEffects!
 * @default #aab4e8
 *
 * @param Overlay7:str
 * @text 07:00 / 7 AM
 * @parent Overlays
 * @desc What overlay is used for this hour?
 * Format: #rrggbb. Requires VisuMZ_2_LightingEffects!
 * @default #ffffff
 *
 * @param Overlay8:str
 * @text 08:00 / 8 AM
 * @parent Overlays
 * @desc What overlay is used for this hour?
 * Format: #rrggbb. Requires VisuMZ_2_LightingEffects!
 * @default #ffffff
 *
 * @param Overlay9:str
 * @text 09:00 / 9 AM
 * @parent Overlays
 * @desc What overlay is used for this hour?
 * Format: #rrggbb. Requires VisuMZ_2_LightingEffects!
 * @default #ffffff
 *
 * @param Overlay10:str
 * @text 10:00 / 10 AM
 * @parent Overlays
 * @desc What overlay is used for this hour?
 * Format: #rrggbb. Requires VisuMZ_2_LightingEffects!
 * @default #ffffff
 *
 * @param Overlay11:str
 * @text 11:00 / 11 AM
 * @parent Overlays
 * @desc What overlay is used for this hour?
 * Format: #rrggbb. Requires VisuMZ_2_LightingEffects!
 * @default #ffffff
 *
 * @param Overlay12:str
 * @text 12:00 / 12 PM
 * @parent Overlays
 * @desc What overlay is used for this hour?
 * Format: #rrggbb. Requires VisuMZ_2_LightingEffects!
 * @default #ffffff
 *
 * @param Overlay13:str
 * @text 13:00 / 1 PM
 * @parent Overlays
 * @desc What overlay is used for this hour?
 * Format: #rrggbb. Requires VisuMZ_2_LightingEffects!
 * @default #ffffff
 *
 * @param Overlay14:str
 * @text 14:00 / 2 PM
 * @parent Overlays
 * @desc What overlay is used for this hour?
 * Format: #rrggbb. Requires VisuMZ_2_LightingEffects!
 * @default #ffffff
 *
 * @param Overlay15:str
 * @text 15:00 / 3 PM
 * @parent Overlays
 * @desc What overlay is used for this hour?
 * Format: #rrggbb. Requires VisuMZ_2_LightingEffects!
 * @default #ffffff
 *
 * @param Overlay16:str
 * @text 16:00 / 4 PM
 * @parent Overlays
 * @desc What overlay is used for this hour?
 * Format: #rrggbb. Requires VisuMZ_2_LightingEffects!
 * @default #ffffff
 *
 * @param Overlay17:str
 * @text 17:00 / 5 PM
 * @parent Overlays
 * @desc What overlay is used for this hour?
 * Format: #rrggbb. Requires VisuMZ_2_LightingEffects!
 * @default #ffffff
 *
 * @param Overlay18:str
 * @text 18:00 / 6 PM
 * @parent Overlays
 * @desc What overlay is used for this hour?
 * Format: #rrggbb. Requires VisuMZ_2_LightingEffects!
 * @default #fbca8f
 *
 * @param Overlay19:str
 * @text 19:00 / 7 PM
 * @parent Overlays
 * @desc What overlay is used for this hour?
 * Format: #rrggbb. Requires VisuMZ_2_LightingEffects!
 * @default #f7941d
 *
 * @param Overlay20:str
 * @text 20:00 / 8 PM
 * @parent Overlays
 * @desc What overlay is used for this hour?
 * Format: #rrggbb. Requires VisuMZ_2_LightingEffects!
 * @default #63a850
 *
 * @param Overlay21:str
 * @text 21:00 / 9 PM
 * @parent Overlays
 * @desc What overlay is used for this hour?
 * Format: #rrggbb. Requires VisuMZ_2_LightingEffects!
 * @default #2e3192
 *
 * @param Overlay22:str
 * @text 22:00 / 10 PM
 * @parent Overlays
 * @desc What overlay is used for this hour?
 * Format: #rrggbb. Requires VisuMZ_2_LightingEffects!
 * @default #2e3192
 *
 * @param Overlay23:str
 * @text 23:00 / 11 PM
 * @parent Overlays
 * @desc What overlay is used for this hour?
 * Format: #rrggbb. Requires VisuMZ_2_LightingEffects!
 * @default #2e3192
 *
 */
/* ----------------------------------------------------------------------------
 * Real Time Vocabulary Settings
 * ----------------------------------------------------------------------------
 */
/*~struct~RealTimeVocab:
 *
 * @param Months
 * @text Month Names
 * 
 * @param MonthsFull
 * @text Full Names
 * @parent Months
 *
 * @param MonthFull1:str
 * @text Month 1
 * @parent MonthsFull
 * @desc Name of this month.
 * @default January
 *
 * @param MonthFull2:str
 * @text Month 2
 * @parent MonthsFull
 * @desc Name of this month.
 * @default February
 *
 * @param MonthFull3:str
 * @text Month 3
 * @parent MonthsFull
 * @desc Name of this month.
 * @default March
 *
 * @param MonthFull4:str
 * @text Month 4
 * @parent MonthsFull
 * @desc Name of this month.
 * @default April
 *
 * @param MonthFull5:str
 * @text Month 5
 * @parent MonthsFull
 * @desc Name of this month.
 * @default May
 *
 * @param MonthFull6:str
 * @text Month 6
 * @parent MonthsFull
 * @desc Name of this month.
 * @default June
 *
 * @param MonthFull7:str
 * @text Month 7
 * @parent MonthsFull
 * @desc Name of this month.
 * @default July
 *
 * @param MonthFull8:str
 * @text Month 8
 * @parent MonthsFull
 * @desc Name of this month.
 * @default August
 *
 * @param MonthFull9:str
 * @text Month 9
 * @parent MonthsFull
 * @desc Name of this month.
 * @default September
 *
 * @param MonthFull10:str
 * @text Month 10
 * @parent MonthsFull
 * @desc Name of this month.
 * @default October
 *
 * @param MonthFull11:str
 * @text Month 11
 * @parent MonthsFull
 * @desc Name of this month.
 * @default November
 *
 * @param MonthFull12:str
 * @text Month 12
 * @parent MonthsFull
 * @desc Name of this month.
 * @default December
 * 
 * @param MonthsAbbr
 * @text Abbreviations
 * @parent Months
 *
 * @param MonthAbbr1:str
 * @text Month 1
 * @parent MonthsAbbr
 * @desc Abbreviation of this month.
 * @default JAN
 *
 * @param MonthAbbr2:str
 * @text Month 2
 * @parent MonthsAbbr
 * @desc Abbreviation of this month.
 * @default FEB
 *
 * @param MonthAbbr3:str
 * @text Month 3
 * @parent MonthsAbbr
 * @desc Abbreviation of this month.
 * @default MAR
 *
 * @param MonthAbbr4:str
 * @text Month 4
 * @parent MonthsAbbr
 * @desc Abbreviation of this month.
 * @default APR
 *
 * @param MonthAbbr5:str
 * @text Month 5
 * @parent MonthsAbbr
 * @desc Abbreviation of this month.
 * @default MAY
 *
 * @param MonthAbbr6:str
 * @text Month 6
 * @parent MonthsAbbr
 * @desc Abbreviation of this month.
 * @default JUN
 *
 * @param MonthAbbr7:str
 * @text Month 7
 * @parent MonthsAbbr
 * @desc Abbreviation of this month.
 * @default JUL
 *
 * @param MonthAbbr8:str
 * @text Month 8
 * @parent MonthsAbbr
 * @desc Abbreviation of this month.
 * @default AUG
 *
 * @param MonthAbbr9:str
 * @text Month 9
 * @parent MonthsAbbr
 * @desc Abbreviation of this month.
 * @default SEP
 *
 * @param MonthAbbr10:str
 * @text Month 10
 * @parent MonthsAbbr
 * @desc Abbreviation of this month.
 * @default OCT
 *
 * @param MonthAbbr11:str
 * @text Month 11
 * @parent MonthsAbbr
 * @desc Abbreviation of this month.
 * @default NOV
 *
 * @param MonthAbbr12:str
 * @text Month 12
 * @parent MonthsAbbr
 * @desc Abbreviation of this month.
 * @default DEC
 * 
 * @param MonthsSeasons
 * @text Seasons
 * @parent Months
 *
 * @param SeasonSpring:str
 * @text Spring
 * @parent MonthsSeasons
 * @desc How "Spring" is displayed.
 * @default Spring
 *
 * @param SeasonSummer:str
 * @text Summer
 * @parent MonthsSeasons
 * @desc How "Summer" is displayed.
 * @default Summer
 *
 * @param SeasonAutumn:str
 * @text Autumn
 * @parent MonthsSeasons
 * @desc How "Autumn" is displayed.
 * @default Autumn
 *
 * @param SeasonWinter:str
 * @text Winter
 * @parent MonthsSeasons
 * @desc How "Winter" is displayed.
 * @default Winter
 *
 * @param Weekdays
 * @text Weekday Names
 * 
 * @param WeekdaysFull
 * @text Full Names
 * @parent Weekdays
 *
 * @param WeekdayFull1:str
 * @text Weekday 1
 * @parent WeekdaysFull
 * @desc Name of this weekday.
 * @default Monday
 *
 * @param WeekdayFull2:str
 * @text Weekday 2
 * @parent WeekdaysFull
 * @desc Name of this weekday.
 * @default Tuesday
 *
 * @param WeekdayFull3:str
 * @text Weekday 3
 * @parent WeekdaysFull
 * @desc Name of this weekday.
 * @default Wednesday
 *
 * @param WeekdayFull4:str
 * @text Weekday 4
 * @parent WeekdaysFull
 * @desc Name of this weekday.
 * @default Thursday
 *
 * @param WeekdayFull5:str
 * @text Weekday 5
 * @parent WeekdaysFull
 * @desc Name of this weekday.
 * @default Friday
 *
 * @param WeekdayFull6:str
 * @text Weekday 6
 * @parent WeekdaysFull
 * @desc Name of this weekday.
 * @default Saturday
 *
 * @param WeekdayFull7:str
 * @text Weekday 7
 * @parent WeekdaysFull
 * @desc Name of this weekday.
 * @default Sunday
 * 
 * @param WeekdaysAbbr
 * @text Abbreviation
 * @parent Weekdays
 *
 * @param WeekdayAbbr1:str
 * @text Weekday 1
 * @parent WeekdaysAbbr
 * @desc Abbreviation of this weekday.
 * @default MON
 *
 * @param WeekdayAbbr2:str
 * @text Weekday 2
 * @parent WeekdaysAbbr
 * @desc Abbreviation of this weekday.
 * @default TUE
 *
 * @param WeekdayAbbr3:str
 * @text Weekday 3
 * @parent WeekdaysAbbr
 * @desc Abbreviation of this weekday.
 * @default WED
 *
 * @param WeekdayAbbr4:str
 * @text Weekday 4
 * @parent WeekdaysAbbr
 * @desc Abbreviation of this weekday.
 * @default THU
 *
 * @param WeekdayAbbr5:str
 * @text Weekday 5
 * @parent WeekdaysAbbr
 * @desc Abbreviation of this weekday.
 * @default FRI
 *
 * @param WeekdayAbbr6:str
 * @text Weekday 6
 * @parent WeekdaysAbbr
 * @desc Abbreviation of this weekday.
 * @default SAT
 *
 * @param WeekdayAbbr7:str
 * @text Weekday 7
 * @parent WeekdaysAbbr
 * @desc Abbreviation of this weekday.
 * @default SUN
 * 
 * @param WeekdaysType
 * @text Weekday Type
 * @parent Weekdays
 *
 * @param WeekdayName:str
 * @text Weekday
 * @parent WeekdaysType
 * @desc How "Weekday" is displayed.
 * @default Weekday
 *
 * @param WeekendName:str
 * @text Weekend
 * @parent WeekdaysType
 * @desc how "Weekend" is displayed.
 * @default Weekend
 *
 * @param Time
 * @text Time-Related
 *
 * @param TimeMeridiem
 * @text Meridiem
 * @parent Time
 *
 * @param TimeAM:str
 * @text Ante Meridiem
 * @parent TimeMeridiem
 * @desc How "Ante Meridiem" is displayed.
 * @default AM
 *
 * @param TimePM:str
 * @text Post Meridiem
 * @parent TimeMeridiem
 * @desc How "Post Meridiem" is displayed.
 * @default PM
 *
 * @param TimeDayCycle
 * @text Day Cycle
 * @parent Time
 *
 * @param TimeDawn:str
 * @text Dawn
 * @parent TimeDayCycle
 * @desc How "Dawn" is displayed.
 * @default Dawn
 *
 * @param TimeDay:str
 * @text Day
 * @parent TimeDayCycle
 * @desc How "Day" is displayed.
 * @default Daytime
 *
 * @param TimeDusk:str
 * @text Dusk
 * @parent TimeDayCycle
 * @desc How "Dusk" is displayed.
 * @default Dusk
 *
 * @param TimeNight:str
 * @text Night
 * @parent TimeDayCycle
 * @desc How "Night" is displayed.
 * @default Nighttime
 *
 */
/* ----------------------------------------------------------------------------
 * Variables & Switches Settings
 * ----------------------------------------------------------------------------
 */
/*~struct~VarSw:
 *
 * @param Variables
 * 
 * @param VarCalendarType
 * @text Calendar
 * @parent Variables
 *
 * @param VarYear:num
 * @text Year Variable
 * @parent VarCalendarType
 * @type variable
 * @desc Select a variable to record the year.
 * Leave at 0 to not use.
 * @default 0
 *
 * @param VarMonth:num
 * @text Month Variable
 * @parent VarCalendarType
 * @type variable
 * @desc Select a variable to record the month.
 * Leave at 0 to not use.
 * @default 0
 *
 * @param VarDate:num
 * @text Date Variable
 * @parent VarCalendarType
 * @type variable
 * @desc Select a variable to record the date.
 * Leave at 0 to not use.
 * @default 0
 *
 * @param VarFullDate:num
 * @text Full Date Variable
 * @parent VarCalendarType
 * @type variable
 * @desc Select a variable to record the full date.
 * Leave at 0 to not use.
 * @default 0
 * 
 * @param VarDayType
 * @text Weekday
 * @parent Variables
 *
 * @param VarWeekday:num
 * @text Weekday Variable
 * @parent VarDayType
 * @type variable
 * @desc Select a variable to record the weekday.
 * Leave at 0 to not use.
 * @default 0
 * 
 * @param VarTimeType
 * @text Time
 * @parent Variables
 *
 * @param VarHour:num
 * @text Hour Variable
 * @parent VarTimeType
 * @type variable
 * @desc Select a variable to record the hour.
 * Leave at 0 to not use.
 * @default 0
 *
 * @param VarMinute:num
 * @text Minute Variable
 * @parent VarTimeType
 * @type variable
 * @desc Select a variable to record the minute.
 * Leave at 0 to not use.
 * @default 0
 *
 * @param VarSecond:num
 * @text Second Variable
 * @parent VarTimeType
 * @type variable
 * @desc Select a variable to record the second.
 * Leave at 0 to not use. Not available for Game Time.
 * @default 0
 *
 * @param VarFullTime:num
 * @text Full Time Variable
 * @parent VarTimeType
 * @type variable
 * @desc Select a variable to record the full time.
 * Leave at 0 to not use.
 * @default 0
 *
 * @param Switches
 * 
 * @param SwSeasonType
 * @text Seasons
 * @parent Switches
 *
 * @param SwSpring:num
 * @text Spring Switch
 * @parent SwSeasonType
 * @type switch
 * @desc Turns on when season is a "Spring" month.
 * Leave at 0 to not use.
 * @default 0
 *
 * @param SwSummer:num
 * @text Summer Switch
 * @parent SwSeasonType
 * @type switch
 * @desc Turns on when season is a "Summer" month.
 * Leave at 0 to not use.
 * @default 0
 *
 * @param SwAutumn:num
 * @text Autumn Switch
 * @parent SwSeasonType
 * @type switch
 * @desc Turns on when season is a "Autumn" month.
 * Leave at 0 to not use.
 * @default 0
 *
 * @param SwWinter:num
 * @text Winter Switch
 * @parent SwSeasonType
 * @type switch
 * @desc Turns on when season is a "Winter" month.
 * Leave at 0 to not use.
 * @default 0
 * 
 * @param SwDayType
 * @text Days
 * @parent Switches
 *
 * @param SwWeekday:num
 * @text Weekday Switch
 * @parent SwDayType
 * @type switch
 * @desc Turns on when day is "Weekday".
 * Leave at 0 to not use.
 * @default 0
 *
 * @param SwWeekend:num
 * @text Weekend Switch
 * @parent SwDayType
 * @type switch
 * @desc Turns on when day is "Weekend".
 * Leave at 0 to not use.
 * @default 0
 * 
 * @param SwHourType
 * @text Hours
 * @parent Switches
 *
 * @param SwDawn:num
 * @text Dawn Switch
 * @parent SwHourType
 * @type switch
 * @desc Turns on when time is "Dawn" hours.
 * Leave at 0 to not use.
 * @default 0
 *
 * @param SwDay:num
 * @text Day Switch
 * @parent SwHourType
 * @type switch
 * @desc Turns on when time is "Day" hours.
 * Leave at 0 to not use.
 * @default 0
 *
 * @param SwDusk:num
 * @text Dusk Switch
 * @parent SwHourType
 * @type switch
 * @desc Turns on when time is "Dusk" hours.
 * Leave at 0 to not use.
 * @default 0
 *
 * @param SwNight:num
 * @text Night Switch
 * @parent SwHourType
 * @type switch
 * @desc Turns on when time is "Night" hours.
 * Leave at 0 to not use.
 * @default 0
 *
 */
/* ----------------------------------------------------------------------------
 * HUD Sprites Settings
 * ----------------------------------------------------------------------------
 */
/*~struct~HudSprite:
 *
 * @param General
 * @text General
 *
 * @param Enable:eval
 * @text Enabled?
 * @parent General
 * @type boolean
 * @on Enable
 * @off Disable
 * @desc Enables usage of the Date/Time HUD.
 * @default true
 *
 * @param Show:eval
 * @text Show by Default
 * @parent General
 * @type boolean
 * @on Show
 * @off Hidden
 * @desc Sets up default visibility of the Date/Time HUD.
 * Individual maps can be adjusted by notetags.
 * @default true
 *
 * @param OpacitySpeed:num
 * @text Opacity Speed
 * @parent General
 * @desc How fast does fade in/out work?
 * Lower is slower. Higher is faster.
 * @default 16
 *
 * @param Position
 * @text Position
 * @parent General
 * 
 * @param PositionX:num
 * @text Position X
 * @parent Position
 * @desc How much to position the HUD's X by.
 * Negative: left. Positive: right.
 * @default +0
 * 
 * @param PositionY:num
 * @text Position Y
 * @parent Position
 * @desc How much to position the HUD's Y by.
 * Negative: up. Positive: down.
 * @default +0
 *
 * @param Season
 * @text Season Sprite
 *
 * @param SeasonEnable:eval
 * @text Enabled?
 * @parent Season
 * @type boolean
 * @on Enable
 * @off Disable
 * @desc Enables usage of this sprite.
 * @default true
 *
 * @param SeasonOpacity:num
 * @text Opacity
 * @parent Season
 * @type number
 * @min 0
 * @max 255
 * @desc What is the default opacity for this sprite?
 * Use a value between 0 and 255.
 * @default 128
 *
 * @param SeasonAnchor
 * @text Anchor
 * @parent Season
 * 
 * @param SeasonAnchorX:num
 * @text Anchor X
 * @parent SeasonAnchor
 * @desc Anchor X value for this sprite.
 * 0.0 - left; 0.5 - center; 1.0 - right
 * @default 0.5
 * 
 * @param SeasonAnchorY:num
 * @text Anchor Y
 * @parent SeasonAnchor
 * @desc Anchor Y value for this sprite.
 * 0.0 - top; 0.5 - middle; 1.0 - bottom
 * @default 0.5
 *
 * @param SeasonOffset
 * @text Offset
 * @parent Season
 * 
 * @param SeasonOffsetX:num
 * @text Offset X
 * @parent SeasonOffset
 * @desc How much to offset this sprite's X by.
 * Negative: left. Positive: right.
 * @default +48
 * 
 * @param SeasonOffsetY:num
 * @text Offset Y
 * @parent SeasonOffset
 * @desc How much to offset this sprite's Y by.
 * Negative: up. Positive: down.
 * @default +48
 *
 * @param SeasonScale
 * @text Scale
 * @parent Season
 * 
 * @param SeasonScaleX:num
 * @text Scale X
 * @parent SeasonScale
 * @desc What is the scale used for this sprite icon's X?
 * 0.0 - 0%; 0.5 - 50%; 1.0 - 100%; 1.5 - 150%; 2.0 - 200%
 * @default 3.0
 * 
 * @param SeasonScaleY:num
 * @text Scale Y
 * @parent SeasonScale
 * @desc What is the scale used for this sprite icon's Y?
 * 0.0 - 0%; 0.5 - 50%; 1.0 - 100%; 1.5 - 150%; 2.0 - 200%
 * @default 3.0
 *
 * @param SeasonIcons
 * @text Icons
 * @parent Season
 * 
 * @param SeasonIconSpring:num
 * @text Spring Icon
 * @parent SeasonIcons
 * @desc What icon is used for spring months?
 * Ignore if there is an image equivalent.
 * @default 69
 * 
 * @param SeasonIconSummer:num
 * @text Summer Icon
 * @parent SeasonIcons
 * @desc What icon is used for summer months?
 * Ignore if there is an image equivalent.
 * @default 70
 * 
 * @param SeasonIconAutumn:num
 * @text Autumn Icon
 * @parent SeasonIcons
 * @desc What icon is used for autumn months?
 * Ignore if there is an image equivalent.
 * @default 68
 * 
 * @param SeasonIconWinter:num
 * @text Winter Icon
 * @parent SeasonIcons
 * @desc What icon is used for winter months?
 * Ignore if there is an image equivalent.
 * @default 65
 *
 * @param SeasonImages
 * @text Images
 * @parent Season
 * 
 * @param SeasonImageSpring:str
 * @text Spring Image
 * @parent SeasonImages
 * @type file
 * @dir img/pictures/
 * @require 1
 * @desc What image is used for spring months?
 * Ignores any icon equivalents.
 * @default 
 * 
 * @param SeasonImageSummer:str
 * @text Summer Image
 * @parent SeasonImages
 * @type file
 * @dir img/pictures/
 * @require 1
 * @desc What image is used for summer months?
 * Ignores any icon equivalents.
 * @default 
 * 
 * @param SeasonImageAutumn:str
 * @text Autumn Image
 * @parent SeasonImages
 * @type file
 * @dir img/pictures/
 * @require 1
 * @desc What image is used for autumn months?
 * Ignores any icon equivalents.
 * @default 
 * 
 * @param SeasonImageWinter:str
 * @text Winter Image
 * @parent SeasonImages
 * @type file
 * @dir img/pictures/
 * @require 1
 * @desc What image is used for winter months?
 * Ignores any icon equivalents.
 * @default 
 *
 * @param DayCycle
 * @text DayCycle Sprite
 *
 * @param DayCycleEnable:eval
 * @text Enabled?
 * @parent DayCycle
 * @type boolean
 * @on Enable
 * @off Disable
 * @desc Enables usage of this sprite.
 * @default true
 *
 * @param DayCycleOpacity:num
 * @text Opacity
 * @parent DayCycle
 * @type number
 * @min 0
 * @max 255
 * @desc What is the default opacity for this sprite?
 * Use a value between 0 and 255.
 * @default 128
 *
 * @param DayCycleAnchor
 * @text Anchor
 * @parent DayCycle
 * 
 * @param DayCycleAnchorX:num
 * @text Anchor X
 * @parent DayCycleAnchor
 * @desc Anchor X value for this sprite.
 * 0.0 - left; 0.5 - center; 1.0 - right
 * @default 0.5
 * 
 * @param DayCycleAnchorY:num
 * @text Anchor Y
 * @parent DayCycleAnchor
 * @desc Anchor Y value for this sprite.
 * 0.0 - top; 0.5 - middle; 1.0 - bottom
 * @default 0.5
 *
 * @param DayCycleOffset
 * @text Offset
 * @parent DayCycle
 * 
 * @param DayCycleOffsetX:num
 * @text Offset X
 * @parent DayCycleOffset
 * @desc How much to offset this sprite's X by.
 * Negative: left. Positive: right.
 * @default +144
 * 
 * @param DayCycleOffsetY:num
 * @text Offset Y
 * @parent DayCycleOffset
 * @desc How much to offset this sprite's Y by.
 * Negative: up. Positive: down.
 * @default +48
 *
 * @param DayCycleScale
 * @text Scale
 * @parent DayCycle
 * 
 * @param DayCycleScaleX:num
 * @text Scale X
 * @parent DayCycleScale
 * @desc What is the scale used for this sprite icon's X?
 * 0.0 - 0%; 0.5 - 50%; 1.0 - 100%; 1.5 - 150%; 2.0 - 200%
 * @default 3.0
 * 
 * @param DayCycleScaleY:num
 * @text Scale Y
 * @parent DayCycleScale
 * @desc What is the scale used for this sprite icon's Y?
 * 0.0 - 0%; 0.5 - 50%; 1.0 - 100%; 1.5 - 150%; 2.0 - 200%
 * @default 3.0
 *
 * @param DayCycleIcons
 * @text Icons
 * @parent DayCycle
 * 
 * @param DayCycleIconDawn:num
 * @text Dawn Icon
 * @parent DayCycleIcons
 * @desc What icon is used for dawn hours?
 * Ignore if there is an image equivalent.
 * @default 73
 * 
 * @param DayCycleIconDay:num
 * @text Day Icon
 * @parent DayCycleIcons
 * @desc What icon is used for day hours?
 * Ignore if there is an image equivalent.
 * @default 87
 * 
 * @param DayCycleIconDusk:num
 * @text Dusk Icon
 * @parent DayCycleIcons
 * @desc What icon is used for dusk hours?
 * Ignore if there is an image equivalent.
 * @default 74
 * 
 * @param DayCycleIconNight:num
 * @text Night Icon
 * @parent DayCycleIcons
 * @desc What icon is used for night?
 * Ignore if there is an image equivalent.
 * @default 88
 *
 * @param DayCycleImages
 * @text Images
 * @parent DayCycle
 * 
 * @param DayCycleImageDawn:str
 * @text Dawn Image
 * @parent DayCycleImages
 * @type file
 * @dir img/pictures/
 * @require 1
 * @desc What image is used for dawn hours?
 * Ignores any icon equivalents.
 * @default 
 * 
 * @param DayCycleImageDay:str
 * @text Day Image
 * @parent DayCycleImages
 * @type file
 * @dir img/pictures/
 * @require 1
 * @desc What image is used for day hours?
 * Ignores any icon equivalents.
 * @default 
 * 
 * @param DayCycleImageDusk:str
 * @text Dusk Image
 * @parent DayCycleImages
 * @type file
 * @dir img/pictures/
 * @require 1
 * @desc What image is used for dusk hours?
 * Ignores any icon equivalents.
 * @default 
 * 
 * @param DayCycleImageNight:str
 * @text Night Image
 * @parent DayCycleImages
 * @type file
 * @dir img/pictures/
 * @require 1
 * @desc What image is used for night hours?
 * Ignores any icon equivalents.
 * @default 
 *
 * @param WeekType
 * @text Weekday Type Sprite
 *
 * @param WeekTypeEnable:eval
 * @text Enabled?
 * @parent WeekType
 * @type boolean
 * @on Enable
 * @off Disable
 * @desc Enables usage of this sprite.
 * @default true
 *
 * @param WeekTypeOpacity:num
 * @text Opacity
 * @parent WeekType
 * @type number
 * @min 0
 * @max 255
 * @desc What is the default opacity for this sprite?
 * Use a value between 0 and 255.
 * @default 128
 *
 * @param WeekTypeAnchor
 * @text Anchor
 * @parent WeekType
 * 
 * @param WeekTypeAnchorX:num
 * @text Anchor X
 * @parent WeekTypeAnchor
 * @desc Anchor X value for this sprite.
 * 0.0 - left; 0.5 - center; 1.0 - right
 * @default 0.5
 * 
 * @param WeekTypeAnchorY:num
 * @text Anchor Y
 * @parent WeekTypeAnchor
 * @desc Anchor Y value for this sprite.
 * 0.0 - top; 0.5 - middle; 1.0 - bottom
 * @default 0.5
 *
 * @param WeekTypeOffset
 * @text Offset
 * @parent WeekType
 * 
 * @param WeekTypeOffsetX:num
 * @text Offset X
 * @parent WeekTypeOffset
 * @desc How much to offset this sprite's X by.
 * Negative: left. Positive: right.
 * @default +240
 * 
 * @param WeekTypeOffsetY:num
 * @text Offset Y
 * @parent WeekTypeOffset
 * @desc How much to offset this sprite's Y by.
 * Negative: up. Positive: down.
 * @default +48
 *
 * @param WeekTypeScale
 * @text Scale
 * @parent WeekType
 * 
 * @param WeekTypeScaleX:num
 * @text Scale X
 * @parent WeekTypeScale
 * @desc What is the scale used for this sprite icon's X?
 * 0.0 - 0%; 0.5 - 50%; 1.0 - 100%; 1.5 - 150%; 2.0 - 200%
 * @default 3.0
 * 
 * @param WeekTypeScaleY:num
 * @text Scale Y
 * @parent WeekTypeScale
 * @desc What is the scale used for this sprite icon's Y?
 * 0.0 - 0%; 0.5 - 50%; 1.0 - 100%; 1.5 - 150%; 2.0 - 200%
 * @default 3.0
 *
 * @param WeekTypeIcons
 * @text Icons
 * @parent WeekType
 * 
 * @param WeekTypeIconWeekday:num
 * @text Weekday Icon
 * @parent WeekTypeIcons
 * @desc What icon is used for weekdays?
 * Ignore if there is an image equivalent.
 * @default 75
 * 
 * @param WeekTypeIconWeekend:num
 * @text Weekend Icon
 * @parent WeekTypeIcons
 * @desc What icon is used for weekends?
 * Ignore if there is an image equivalent.
 * @default 84
 *
 * @param WeekTypeImages
 * @text Images
 * @parent WeekType
 * 
 * @param WeekTypeImageWeekday:str
 * @text Weekday Image
 * @parent WeekTypeImages
 * @type file
 * @dir img/pictures/
 * @require 1
 * @desc What image is used for weekdays?
 * Ignores any icon equivalents.
 * @default 
 * 
 * @param WeekTypeImageWeekend:str
 * @text Weekend Image
 * @parent WeekTypeImages
 * @type file
 * @dir img/pictures/
 * @require 1
 * @desc What image is used for weekends?
 * Ignores any icon equivalents.
 * @default 
 *
 * @param Year
 * @text Year Sprite
 *
 * @param YearEnable:eval
 * @text Enabled?
 * @parent Year
 * @type boolean
 * @on Enable
 * @off Disable
 * @desc Enables usage of this sprite.
 * @default true
 *
 * @param YearAngle:num
 * @text Angle
 * @parent Year
 * @desc What is the angle used for this sprite?
 * Value is written in degrees.
 * @default +15
 *
 * @param YearFmt:str
 * @text Year Format
 * @parent Year
 * @desc How is the year written when it's less than 4 digits?
 * %1 - Current Year
 * @default Year %1
 *
 * @param YearSize
 * @text Size
 * @parent Year
 * 
 * @param YearSizeWidth:num
 * @text Width
 * @parent YearSize
 * @type number
 * @min 1
 * @desc What is the width of this sprite in pixels?
 * @default 200
 * 
 * @param YearSizeHeight:num
 * @text Height
 * @parent YearSize
 * @type number
 * @min 1
 * @desc What is the height of this sprite in pixels?
 * @default 40
 *
 * @param YearAnchor
 * @text Anchor
 * @parent Year
 * 
 * @param YearAnchorX:num
 * @text Anchor X
 * @parent YearAnchor
 * @desc Anchor X value for this sprite.
 * 0.0 - left; 0.5 - center; 1.0 - right
 * @default 0.5
 * 
 * @param YearAnchorY:num
 * @text Anchor Y
 * @parent YearAnchor
 * @desc Anchor Y value for this sprite.
 * 0.0 - top; 0.5 - middle; 1.0 - bottom
 * @default 0.5
 *
 * @param YearOffset
 * @text Offset
 * @parent Year
 * 
 * @param YearOffsetX:num
 * @text Offset X
 * @parent YearOffset
 * @desc How much to offset this sprite's X by.
 * Negative: left. Positive: right.
 * @default +48
 * 
 * @param YearOffsetY:num
 * @text Offset Y
 * @parent YearOffset
 * @desc How much to offset this sprite's Y by.
 * Negative: up. Positive: down.
 * @default +30
 *
 * @param Year_DrawText_JS:func
 * @text JS: Draw Text
 * @parent Year
 * @type note
 * @desc Code used to draw the text for this sprite.
 * @default "// Declare Constants\nconst bitmap = arguments[0];\nconst year = TimeManager.getYear();\nlet text = String(year);\nif (text.length < 4) {\n    const fmt = TextManager.DATE_TIME_SYSTEM.yearFmt;\n    text = fmt.format(year);\n}\n\n// Change Font Settings\nbitmap.fontFace = 'Times New Roman';\nbitmap.fontSize = 32;\nbitmap.outlineWidth = 5;\nbitmap.outlineColor = 'rgba(0, 0, 0, 0.8)';\n\n// Draw Text\nbitmap.drawText(text, 0, 0, bitmap.width, bitmap.height, 'center');"
 *
 * @param Month
 * @text Month Sprite
 *
 * @param MonthEnable:eval
 * @text Enabled?
 * @parent Month
 * @type boolean
 * @on Enable
 * @off Disable
 * @desc Enables usage of this sprite.
 * @default true
 *
 * @param MonthAngle:num
 * @text Angle
 * @parent Month
 * @desc What is the angle used for this sprite?
 * Value is written in degrees.
 * @default +0
 *
 * @param MonthSize
 * @text Size
 * @parent Month
 * 
 * @param MonthSizeWidth:num
 * @text Width
 * @parent MonthSize
 * @type number
 * @min 1
 * @desc What is the width of this sprite in pixels?
 * @default 200
 * 
 * @param MonthSizeHeight:num
 * @text Height
 * @parent MonthSize
 * @type number
 * @min 1
 * @desc What is the height of this sprite in pixels?
 * @default 40
 *
 * @param MonthAnchor
 * @text Anchor
 * @parent Month
 * 
 * @param MonthAnchorX:num
 * @text Anchor X
 * @parent MonthAnchor
 * @desc Anchor X value for this sprite.
 * 0.0 - left; 0.5 - center; 1.0 - right
 * @default 0.5
 * 
 * @param MonthAnchorY:num
 * @text Anchor Y
 * @parent MonthAnchor
 * @desc Anchor Y value for this sprite.
 * 0.0 - top; 0.5 - middle; 1.0 - bottom
 * @default 0.5
 *
 * @param MonthOffset
 * @text Offset
 * @parent Month
 * 
 * @param MonthOffsetX:num
 * @text Offset X
 * @parent MonthOffset
 * @desc How much to offset this sprite's X by.
 * Negative: left. Positive: right.
 * @default +125
 * 
 * @param MonthOffsetY:num
 * @text Offset Y
 * @parent MonthOffset
 * @desc How much to offset this sprite's Y by.
 * Negative: up. Positive: down.
 * @default +20
 *
 * @param Month_DrawText_JS:func
 * @text JS: Draw Text
 * @parent Month
 * @type note
 * @desc Code used to draw the text for this sprite.
 * @default "// Declare Constants\nconst bitmap = arguments[0];\nconst monthID = TimeManager.getMonth();\nconst monthName = TextManager.getMonthName(monthID);\nconst monthAbbr = TextManager.getMonthAbbr(monthID);\n\n// Change Font Settings\nbitmap.fontFace = 'Times New Roman';\nbitmap.fontSize = 24;\nbitmap.outlineWidth = 5;\nbitmap.outlineColor = 'rgba(0, 0, 0, 0.8)';\n\n// Draw Text\nbitmap.drawText(monthAbbr, 0, 0, bitmap.width, bitmap.height, 'center');"
 *
 * @param Date
 * @text Date Sprite
 *
 * @param DateEnable:eval
 * @text Enabled?
 * @parent Date
 * @type boolean
 * @on Enable
 * @off Disable
 * @desc Enables usage of this sprite.
 * @default true
 *
 * @param DateAngle:num
 * @text Angle
 * @parent Date
 * @desc What is the angle used for this sprite?
 * Value is written in degrees.
 * @default +0
 *
 * @param DateSize
 * @text Size
 * @parent Date
 * 
 * @param DateSizeWidth:num
 * @text Width
 * @parent DateSize
 * @type number
 * @min 1
 * @desc What is the width of this sprite in pixels?
 * @default 200
 * 
 * @param DateSizeHeight:num
 * @text Height
 * @parent DateSize
 * @type number
 * @min 1
 * @desc What is the height of this sprite in pixels?
 * @default 40
 *
 * @param DateAnchor
 * @text Anchor
 * @parent Date
 * 
 * @param DateAnchorX:num
 * @text Anchor X
 * @parent DateAnchor
 * @desc Anchor X value for this sprite.
 * 0.0 - left; 0.5 - center; 1.0 - right
 * @default 0.5
 * 
 * @param DateAnchorY:num
 * @text Anchor Y
 * @parent DateAnchor
 * @desc Anchor Y value for this sprite.
 * 0.0 - top; 0.5 - middle; 1.0 - bottom
 * @default 0.5
 *
 * @param DateOffset
 * @text Offset
 * @parent Date
 * 
 * @param DateOffsetX:num
 * @text Offset X
 * @parent DateOffset
 * @desc How much to offset this sprite's X by.
 * Negative: left. Positive: right.
 * @default +175
 * 
 * @param DateOffsetY:num
 * @text Offset Y
 * @parent DateOffset
 * @desc How much to offset this sprite's Y by.
 * Negative: up. Positive: down.
 * @default +20
 *
 * @param Date_DrawText_JS:func
 * @text JS: Draw Text
 * @parent Date
 * @type note
 * @desc Code used to draw the text for this sprite.
 * @default "// Declare Constants\nconst bitmap = arguments[0];\nconst date = TimeManager.getDate();\n\n// Change Font Settings\nbitmap.fontFace = 'Times New Roman';\nbitmap.fontSize = 36;\nbitmap.outlineWidth = 5;\nbitmap.outlineColor = 'rgba(0, 0, 0, 0.8)';\n\n// Draw Text\nbitmap.drawText(date, 0, 0, bitmap.width, bitmap.height, 'center');"
 *
 * @param Weekday
 * @text Weekday Sprite
 *
 * @param WeekdayEnable:eval
 * @text Enabled?
 * @parent Weekday
 * @type boolean
 * @on Enable
 * @off Disable
 * @desc Enables usage of this sprite.
 * @default true
 *
 * @param WeekdayAngle:num
 * @text Angle
 * @parent Weekday
 * @desc What is the angle used for this sprite?
 * Value is written in degrees.
 * @default -15
 *
 * @param WeekdaySize
 * @text Size
 * @parent Weekday
 * 
 * @param WeekdaySizeWidth:num
 * @text Width
 * @parent WeekdaySize
 * @type number
 * @min 1
 * @desc What is the width of this sprite in pixels?
 * @default 200
 * 
 * @param WeekdaySizeHeight:num
 * @text Height
 * @parent WeekdaySize
 * @type number
 * @min 1
 * @desc What is the height of this sprite in pixels?
 * @default 40
 *
 * @param WeekdayAnchor
 * @text Anchor
 * @parent Weekday
 * 
 * @param WeekdayAnchorX:num
 * @text Anchor X
 * @parent WeekdayAnchor
 * @desc Anchor X value for this sprite.
 * 0.0 - left; 0.5 - center; 1.0 - right
 * @default 0.5
 * 
 * @param WeekdayAnchorY:num
 * @text Anchor Y
 * @parent WeekdayAnchor
 * @desc Anchor Y value for this sprite.
 * 0.0 - top; 0.5 - middle; 1.0 - bottom
 * @default 0.5
 *
 * @param WeekdayOffset
 * @text Offset
 * @parent Weekday
 * 
 * @param WeekdayOffsetX:num
 * @text Offset X
 * @parent WeekdayOffset
 * @desc How much to offset this sprite's X by.
 * Negative: left. Positive: right.
 * @default +240
 * 
 * @param WeekdayOffsetY:num
 * @text Offset Y
 * @parent WeekdayOffset
 * @desc How much to offset this sprite's Y by.
 * Negative: up. Positive: down.
 * @default +30
 *
 * @param Weekday_DrawText_JS:func
 * @text JS: Draw Text
 * @parent Weekday
 * @type note
 * @desc Code used to draw the text for this sprite.
 * @default "// Declare Constants\nconst bitmap = arguments[0];\nconst weekdayID = TimeManager.getWeekday();\nconst weekdayName = TextManager.getWeekdayName(weekdayID);\nconst weekdayAbbr = TextManager.getWeekdayAbbr(weekdayID);\n\n// Change Font Settings\nbitmap.fontFace = 'Times New Roman';\nbitmap.fontSize = 32;\nbitmap.outlineWidth = 5;\nbitmap.outlineColor = 'rgba(0, 0, 0, 0.8)';\n\n// Draw Text\nbitmap.drawText(weekdayAbbr, 0, 0, bitmap.width, bitmap.height, 'center');"
 *
 * @param Time
 * @text Time Sprite
 *
 * @param TimeEnable:eval
 * @text Enabled?
 * @parent Time
 * @type boolean
 * @on Enable
 * @off Disable
 * @desc Enables usage of this sprite.
 * @default true
 *
 * @param TimeAngle:num
 * @text Angle
 * @parent Time
 * @desc What is the angle used for this sprite?
 * Value is written in degrees.
 * @default +0
 *
 * @param TimeSize
 * @text Size
 * @parent Time
 * 
 * @param TimeSizeWidth:num
 * @text Width
 * @parent TimeSize
 * @type number
 * @min 1
 * @desc What is the width of this sprite in pixels?
 * @default 200
 * 
 * @param TimeSizeHeight:num
 * @text Height
 * @parent TimeSize
 * @type number
 * @min 1
 * @desc What is the height of this sprite in pixels?
 * @default 40
 *
 * @param TimeAnchor
 * @text Anchor
 * @parent Time
 * 
 * @param TimeAnchorX:num
 * @text Anchor X
 * @parent TimeAnchor
 * @desc Anchor X value for this sprite.
 * 0.0 - left; 0.5 - center; 1.0 - right
 * @default 0.5
 * 
 * @param TimeAnchorY:num
 * @text Anchor Y
 * @parent TimeAnchor
 * @desc Anchor Y value for this sprite.
 * 0.0 - top; 0.5 - middle; 1.0 - bottom
 * @default 0.5
 *
 * @param TimeOffset
 * @text Offset
 * @parent Time
 * 
 * @param TimeOffsetX:num
 * @text Offset X
 * @parent TimeOffset
 * @desc How much to offset this sprite's X by.
 * Negative: left. Positive: right.
 * @default +144
 * 
 * @param TimeOffsetY:num
 * @text Offset Y
 * @parent TimeOffset
 * @desc How much to offset this sprite's Y by.
 * Negative: up. Positive: down.
 * @default +60
 *
 * @param Time_DrawText_JS:func
 * @text JS: Draw Text
 * @parent Time
 * @type note
 * @desc Code used to draw the text for this sprite.
 * @default "// Declare Constants\nconst bitmap = arguments[0];\nconst hour = TimeManager.getHour();\nconst hourMilitary = TextManager.getMilitaryHour(hour);\nconst hourMeridiem = TextManager.getMeridiemHour(hour);\nconst minute = TimeManager.getMinute().padZero(2);\nconst meridiem = TextManager.getMeridiemForHour(hour);\n\n// Determine Time\nlet time = '%1:%2'.format(hourMeridiem, minute);;\ntime += ' ' + meridiem;\n\n// Change Font Settings\nbitmap.fontFace = 'Times New Roman';\nbitmap.fontSize = 40;\nbitmap.outlineWidth = 6;\nbitmap.outlineColor = 'rgba(0, 0, 0, 0.8)';\n\n// Draw Text\nbitmap.drawText(time, 0, 0, bitmap.width, bitmap.height, 'center');"
 *
 */
/* ----------------------------------------------------------------------------
 * Options Settings
 * ----------------------------------------------------------------------------
 */
/*~struct~Options:
 *
 * @param Options
 * @text Options
 *
 * @param AddOption:eval
 * @text Add Option?
 * @parent Options
 * @type boolean
 * @on Add
 * @off Don't Add
 * @desc Add the 'Date Time HUD' option to the Options menu?
 * @default true
 *
 * @param AdjustRect:eval
 * @text Adjust Window Height
 * @parent Options
 * @type boolean
 * @on Adjust
 * @off Don't
 * @desc Automatically adjust the options window height?
 * @default true
 *
 * @param Name:str
 * @text Option Name
 * @parent Options
 * @desc Command name of the option.
 * @default Show Date & Time
 *
 */
//=============================================================================

const _0x30e6d8=_0x567d;(function(_0x1dcd71,_0x121d8a){const _0x45fe36=_0x567d,_0x4254da=_0x1dcd71();while(!![]){try{const _0x5f4afd=parseInt(_0x45fe36(0xe7))/0x1*(parseInt(_0x45fe36(0x30a))/0x2)+parseInt(_0x45fe36(0x1a7))/0x3*(-parseInt(_0x45fe36(0x1ba))/0x4)+-parseInt(_0x45fe36(0x288))/0x5*(-parseInt(_0x45fe36(0x1c0))/0x6)+parseInt(_0x45fe36(0x2a9))/0x7*(parseInt(_0x45fe36(0x2b4))/0x8)+-parseInt(_0x45fe36(0x192))/0x9+parseInt(_0x45fe36(0x117))/0xa*(-parseInt(_0x45fe36(0x2b5))/0xb)+-parseInt(_0x45fe36(0x18b))/0xc*(-parseInt(_0x45fe36(0x1f3))/0xd);if(_0x5f4afd===_0x121d8a)break;else _0x4254da['push'](_0x4254da['shift']());}catch(_0x2f54c0){_0x4254da['push'](_0x4254da['shift']());}}}(_0x1c1c,0xa6e13));var label='DateTimeSystem',tier=tier||0x0,dependencies=[_0x30e6d8(0x16a)],pluginData=$plugins['filter'](function(_0x24ed7a){const _0x40a427=_0x30e6d8;return _0x24ed7a[_0x40a427(0xd1)]&&_0x24ed7a[_0x40a427(0x23c)][_0x40a427(0x174)]('['+label+']');})[0x0];VisuMZ[label][_0x30e6d8(0x336)]=VisuMZ[label]['Settings']||{},VisuMZ[_0x30e6d8(0x1ea)]=function(_0x1bdfae,_0x322289){const _0x4ab5ee=_0x30e6d8;for(const _0x17f470 in _0x322289){if(_0x17f470[_0x4ab5ee(0x12a)](/(.*):(.*)/i)){const _0x5e3c84=String(RegExp['$1']),_0x2a188d=String(RegExp['$2'])['toUpperCase']()[_0x4ab5ee(0x2a5)]();let _0x58f641,_0x238d68,_0x55e8b5;switch(_0x2a188d){case _0x4ab5ee(0x110):_0x58f641=_0x322289[_0x17f470]!==''?Number(_0x322289[_0x17f470]):0x0;break;case _0x4ab5ee(0x20d):_0x238d68=_0x322289[_0x17f470]!==''?JSON[_0x4ab5ee(0x101)](_0x322289[_0x17f470]):[],_0x58f641=_0x238d68[_0x4ab5ee(0x25c)](_0x56007b=>Number(_0x56007b));break;case _0x4ab5ee(0x1c7):_0x58f641=_0x322289[_0x17f470]!==''?eval(_0x322289[_0x17f470]):null;break;case _0x4ab5ee(0xfc):_0x238d68=_0x322289[_0x17f470]!==''?JSON[_0x4ab5ee(0x101)](_0x322289[_0x17f470]):[],_0x58f641=_0x238d68[_0x4ab5ee(0x25c)](_0x236d93=>eval(_0x236d93));break;case'JSON':_0x58f641=_0x322289[_0x17f470]!==''?JSON['parse'](_0x322289[_0x17f470]):'';break;case _0x4ab5ee(0x2b2):_0x238d68=_0x322289[_0x17f470]!==''?JSON[_0x4ab5ee(0x101)](_0x322289[_0x17f470]):[],_0x58f641=_0x238d68[_0x4ab5ee(0x25c)](_0x4da3d8=>JSON['parse'](_0x4da3d8));break;case _0x4ab5ee(0x1a1):_0x58f641=_0x322289[_0x17f470]!==''?new Function(JSON['parse'](_0x322289[_0x17f470])):new Function('return\x200');break;case _0x4ab5ee(0x2bb):_0x238d68=_0x322289[_0x17f470]!==''?JSON[_0x4ab5ee(0x101)](_0x322289[_0x17f470]):[],_0x58f641=_0x238d68['map'](_0x364674=>new Function(JSON[_0x4ab5ee(0x101)](_0x364674)));break;case _0x4ab5ee(0x207):_0x58f641=_0x322289[_0x17f470]!==''?String(_0x322289[_0x17f470]):'';break;case'ARRAYSTR':_0x238d68=_0x322289[_0x17f470]!==''?JSON['parse'](_0x322289[_0x17f470]):[],_0x58f641=_0x238d68['map'](_0x2dbafb=>String(_0x2dbafb));break;case _0x4ab5ee(0x12d):_0x55e8b5=_0x322289[_0x17f470]!==''?JSON[_0x4ab5ee(0x101)](_0x322289[_0x17f470]):{},_0x58f641=VisuMZ['ConvertParams']({},_0x55e8b5);break;case _0x4ab5ee(0x108):_0x238d68=_0x322289[_0x17f470]!==''?JSON[_0x4ab5ee(0x101)](_0x322289[_0x17f470]):[],_0x58f641=_0x238d68[_0x4ab5ee(0x25c)](_0x1c931f=>VisuMZ[_0x4ab5ee(0x1ea)]({},JSON[_0x4ab5ee(0x101)](_0x1c931f)));break;default:continue;}_0x1bdfae[_0x5e3c84]=_0x58f641;}}return _0x1bdfae;},(_0x480680=>{const _0x364aa1=_0x30e6d8,_0x262f2e=_0x480680[_0x364aa1(0x208)];for(const _0x569723 of dependencies){if(!Imported[_0x569723]){alert(_0x364aa1(0x304)[_0x364aa1(0x123)](_0x262f2e,_0x569723)),SceneManager[_0x364aa1(0x32b)]();break;}}const _0x20f7be=_0x480680['description'];if(_0x20f7be[_0x364aa1(0x12a)](/\[Version[ ](.*?)\]/i)){const _0x5fc947=Number(RegExp['$1']);_0x5fc947!==VisuMZ[label][_0x364aa1(0x1fa)]&&(alert(_0x364aa1(0x2f3)['format'](_0x262f2e,_0x5fc947)),SceneManager[_0x364aa1(0x32b)]());}if(_0x20f7be[_0x364aa1(0x12a)](/\[Tier[ ](\d+)\]/i)){const _0x154406=Number(RegExp['$1']);_0x154406<tier?(alert(_0x364aa1(0x272)[_0x364aa1(0x123)](_0x262f2e,_0x154406,tier)),SceneManager[_0x364aa1(0x32b)]()):tier=Math[_0x364aa1(0x17e)](_0x154406,tier);}VisuMZ['ConvertParams'](VisuMZ[label][_0x364aa1(0x336)],_0x480680[_0x364aa1(0x1f5)]);})(pluginData);if(VisuMZ[_0x30e6d8(0x128)][_0x30e6d8(0x1fa)]<1.77){let text='';text+=_0x30e6d8(0x26a),text+=_0x30e6d8(0xe0),alert(text),SceneManager[_0x30e6d8(0x32b)]();}function _0x567d(_0x5e476e,_0x431403){const _0x1c1c1b=_0x1c1c();return _0x567d=function(_0x567dca,_0x3a2854){_0x567dca=_0x567dca-0xc8;let _0x4fb98e=_0x1c1c1b[_0x567dca];return _0x4fb98e;},_0x567d(_0x5e476e,_0x431403);}function _0x1c1c(){const _0x21eed7=['VisuMZ_0_CoreEngine\x20needs\x20to\x20be\x20updated\x20','minutesInHour','clamp','realTimeMonth','year','split','_cache_season','ChangeVariable','%1\x20is\x20incorrectly\x20placed\x20on\x20the\x20plugin\x20list.\x0aIt\x20is\x20a\x20Tier\x20%2\x20plugin\x20placed\x20over\x20other\x20Tier\x20%3\x20plugins.\x0aPlease\x20reorder\x20the\x20plugin\x20list\x20from\x20smallest\x20to\x20largest\x20tier\x20numbers.','This\x20is\x20a\x20static\x20class','GameTimeVocab','addLoadListener','gameTimeYear','Spriteset_Base_createBaseFilters','_cache_year','update','time','DrawHudDate','initDateTimeSystemGameTime','Scene_Boot_onDatabaseLoaded','realTimeHour','synchToGameTime','opacitySpeed','clearTimeTone','getHours','DrawHudTime','day','readFlag','setValue','RealTimeGeneral','1879905adBYpJ','isSceneMap','VisuMZ_1_BattleCore','getWeekdayName','DateAnchorY','TimeAngle','angle','TimeSizeHeight','getMinuteRaw','skillCostCond','_dayTimeTilesetLoops','NoTimeTone','Months','price','getVisibility','defaultType','SwDusk','updateDateTimeSystem','forceRefreshHUD','getMeridiemHour','LeapYearCalc','padZero','gameOverlay','CheckGoodsAvailableToBuy','TimeAnchorY','SeasonScaleX','none','DateTimeSystem','updateGameTimeSwitchesVariables','trim','getMeridiemForHour','_weektypeSprite','synchToRealTime','9506MYpUru','VisuMZ_1_ItemsEquipsCore','checkDayCycle','SeasonImageAutumn','gameTimeSeason','SeasonIconSummer','_seasonSprite','shopBuyCondition','_timeToneFilter','ARRAYJSON','meetsGameTimeUpdateParameterConditions','1816GPEawp','77bbnsQZ','setDateTimeSystemHudVisible','_needsRefresh','WeekdayAbbr%1','SeasonSummer','AutumnMonths','ARRAYFUNC','onAfterLoad','gameTimeMeridiem','getMonth','updateBaseFilters','updateRealTimeSwitchesVariables','tilesetDawn','Days','enable','scale','defaultShowHud','GameTime_RecordToVariables','CheckBaseTroopID','blt','SwDay','_yearSprite','checkSeason','ConfigManager_makeData','getMinutesInHour','game','updateWeektypeSpriteBitmap','Mechanics','toUpperCase','convertDateTimeGameEscapeCodes','size','GameTime','getSeconds','DrawHudYear','canUpdateGameTime','DateOverflow','checkGameTimeHourOverflow','WeekTypeAnchorX','setColorTone','ChangeSwitch','CheckGameTimeLeapYear','HourOverflow','WeekdayOffsetX','gameTimeDayCycle','_monthSprite','realTimeMinute','SeasonAnchorX','VarMinute','tilesetDay','CalcStateTurnAdjust','GameTime_PauseTimeEnd','DATE_TIME_SYSTEM','YearEnable','Options','moveRouteForcing','minute','VarSecond','DawnHours','Year_DrawText_JS','ChangeAllSwitches','Spriteset_Base_updateBaseFilters','updateWeekdaySpriteBitmap','%1\x27s\x20version\x20does\x20not\x20match\x20plugin\x27s.\x20Please\x20update\x20it\x20in\x20the\x20Plugin\x20Manager.','RealTime_RecordToVariables','MonthSizeWidth','getMilitaryHour','Month_DrawText_JS','SeasonScaleY','MonthEnable','GameTime_ClearDilation','Abbr','checkGameTimeMinuteOverflow','defaultTone','images','clearTimeOverlay','number','TimeOffsetX','_timeTone','!\x0a\x0a','%1\x20is\x20missing\x20a\x20required\x20plugin.\x0aPlease\x20install\x20%2\x20into\x20the\x20Plugin\x20Manager.','_timeSprite','Game_BattlerBase_prepareResetStateCounts','battlebackAutumn2','DuskHours','increaseGameTimeDays','2UfETpz','WeekTypeScaleX','Weekday','NightHours','daycycle','container','military','TimeTone','Error','dawn','_vehicleGettingOn','prototype','convertDateTimeRealEscapeCodes','Window_Base_preConvertEscapeCharacters','DayCycleImageNight','getMinute','WeekdayAngle','updateTimeSpriteBitmap','winter','getGameTimeTotalWeekdays','getTimeOverlayForHour','note','smooth','createBaseFilters','troopEncounterCond','updateTimeOverlay','TimeAM','isDateTimeHudVisible','AddOption','getFullYear','isCurrentDateAhead','summer','TimeEnable','exit','PositionY','ceil','clearDateTimeSystem','getSecond','isRealTime','Weekends','calcTotalDaysBetweenDates','LoadMinDiff','meetsDateTimeSystemConditions','Game_Action_applyVariance','Settings','DateAnchorX','checkWeekdayType','DayCycleImageDay','HoursInDay','Game_Player_meetsEncounterConditions','_battleback1Name','_cache_minute','Mechanics\x20settings\x20or\x20duplicate\x20this\x20troop\x20to\x20an\x20ID\x20that\x20is\x20not\x20','BattleCore','_usesTimeTone','applyData','initDateTimeSystemSaveTime','getYear','updateTimeTone','status','gameTimeMinute','military\x20pad','BufferPluginParameters','skillRequireCond','addChild','getGameTimeMonthData','SwWeekend','weektype','getGameTimeWeekdayData','width','realTimeDate','isDateTimeSystemHudVisible','initMembers','MonthOffsetX','in\x20order\x20for\x20VisuMZ_2_DateTimeSystem\x20to\x20work.','recordRealTime','Window_Options_addGeneralOptions','Enable','isGameTime','_cache_weektype','_context','1237162sCEPhA','goodsToItem','GameTimeSettings','DateSizeHeight','Weekday_DrawText_JS','convertDateTimeEscapeCodes','hoursInDay','SwDawn','pauseConditions','eventRunning','offset','a\x20Base\x20Troop.\x0a\x0a','iconHeight','realTimeSecond','CalcShopPriceRate','getTimeType','YearSizeWidth','WeekTypeIconWeekday','VisuMZ_4_Debugger','isSkill','stateTurnsCond','ARRAYEVAL','VisuMZ_1_EventsMoveCore','GameTimeTone','Window_ShopBuy_price','battlebackSpring1','parse','imageSmoothingEnabled','_debugActive','meetsGameTimeUpdateCompatibilityConditions','WeekdayOffsetY','VarFullTime','TimeSizeWidth','ARRAYSTRUCT','isMoveRouteForcing','DayCycleOffsetX','_lastHour','_pauseGameTime','startGameTime','Game_System_onAfterLoad','processSeasonTileset','NUM','WeekTypeOffsetY','TimeDawn','realTimeMeridiemFor','SwNight','setupSeasonalBattlebackRegions','RealTimeData','1408550lCZGyV','AdjustRect','start','tilesetSummer','Game_BattlerBase_adjustSkillCost','_realTime','VarYear','enabled','length','sprites','opacity','onDatabaseLoaded','format','onBeforeSave','saveLoadVarID','processGameTimeUpdate','matchLineCondition','CoreEngine','changeMsPerGameTimeMinute','match','SeasonImageSpring','_stateTurns','STRUCT','GameTimeGeneral','_cache_month','tileset','anchor','tilesetAutumn','GameTime_ChangeTimeTo','DayCycleOffsetY','gameTimeMonth','StartDate','pad','TimeAnchorX','VisuMZ_1_SkillsStatesCore','StartWeekday','GameTime_TimeDilation','bind','isBattleTest','isGameTimePaused','totalMonths','%1%2%3','initialize','_timeOverlay','WeekTypeIconWeekend','second','remove','Game_Map_setup','Scene_Base_createWindowLayer','indexOf','fullDate','SeasonSpring','WeekTypeAnchorY','battlebackSummer2','updateMonthSpriteBitmap','gameTimeHour','SwSpring','toLowerCase','RegExp','isNotUsingTime','Error\x20with\x20Troop\x20ID\x20','SwSummer','_date','battlebackWinter2','GameTime_ChangeWeekdayTo','WeekTypeOpacity','maxCommands','_battleback2Name','battlebackAutumn1','processDateTimeSystemSaveTimeDifference','registerCommand','PauseGatheringFollowers','forceRefresh','CalcSkillCostChanges','shopPriceCondition','tilesetDusk','⚠️⚠️⚠️\x20WARNING!!!\x20⚠️⚠️⚠️\x0a\x0aGame\x20Time\x20Variable\x20Plugin\x20Parameters\x20cannot\x20equal\x20Real\x20Time\x20Variable\x20Plugin\x20Parameters!\x20Make\x20them\x20different!','arrayToHex','createTimeToneFilter','areFollowersGathering','DrawHudMonth','MonthSizeHeight','DateOffsetY','VisuMZ_0_CoreEngine','msLimit','SeasonOffsetX','SummerMonths','_dateTimeType','msPerMinute','VarDate','realTimeSeason','createDateSprites','getNextHour','includes','onLoadSuccess','VarHour','YearSizeHeight','DayCycleIconDay','_%1Sprite','SwWeekday','getDate','_dateSprite','PositionX','max','gameTime','_tilesetId','abbr','Game_Screen_clear','UpdateSpriteImage','SeasonIconSpring','Weekdays','VarFullDate','WeekdayOverflow','round','getMonthName','SeasonAnchorY','2827596BAwhUv','troopId','battlebackWinter1','WeekTypeImageWeekday','matchRangeCondition','WinterMonths','realTimeMeridiem','5542821jkqByp','MonthAnchorY','battlebackSummer1','gameTimeSecond','RealTime','WeekTypeEnable','hexToArray','initDateTimeSystemSettings','timeStruct','DayCycleIconNight','isUseTimeOverlay','starting','Scene_Boot_start','_dateTimeHudVisible','push','FUNC','You\x20cannot\x20use\x20Date\x20&\x20Time\x20System\x20encounter\x20requirements\x20with\x20','gameTone','YearFmt','spring','VarMonth','1028745QGLabd','meetsEncounterConditions','addGeneralOptions','roundMinutes','SeasonAutumn','VisuMZ_1_SaveCore','checkGameTimeWeekdayOverflow','updateRealTime','hour','create','TimeDay','GameTimeData','RealTimeToneOverlay','SpringMonths','month','updateVisibility','getTime','bitmap','season','4EOnnaZ','increaseGameTimeData','getGameTimeTotalMonths','weekday','autumn','SwWinter','6uaKaaA','UpdateSpriteIcon','StartHour','tilesetWinter','gameTimeSynchronizeWeekday','Game_BattlerBase_meetsSkillConditions','updateTimeToneFilter','EVAL','CalcSkillDmgRate','processSeasonTilesetNotetags','_lastMin','startRealTime','date','paused','checkGameTimeDateOverflow','YearOffsetX','SeasonOffsetY','isEventRunning','gameTimeDate','VarWeekday','MeetsSkillConditions','makeData','SETTINGS','gameTimeWeekDay','updateDayCycleSpriteBitmap','updateDateSpriteBitmap','Season','addDateTimeSystemCommands','getDay','nextHour','real','Show','getHoursInDay','updateGameTimeData','bypassTilesetSwap','skillDmgCond','getMonthDays','adjustSkillCost','Date','HudSprite','MonthFull%1','DayCycleAnchorX','ConvertParams','restartGameTime','meetsSkillConditions','realTimeDayCycle','DrawHudWeekday','full','getHour','_dateTimeHudSprite','MonthOffsetY','39OLLinS','DateOffsetX','parameters','WeekdayFull%1','SeasonEnable','_weekdaySprite','constructor','version','fullTime','DayHours','TimeDusk','realWeekDayType','#ffffff','YearAnchorX','iconWidth','gameWeekDayType','OpacitySpeed','DayCycleScaleY','a\x20troop\x20designated\x20as\x20a\x20\x22Base\x20Troop\x22.\x20','_scene','STR','name','updateGameTime','position','Date_DrawText_JS','realTimeWeekDay','ARRAYNUM','DateAngle','updateYearSpriteBitmap','WeekdayType','createWindowLayer','DefaultTimeType','LeapMonth','Game_System_onBeforeSave','Time_DrawText_JS','DayCycleIconDusk','SeasonWinter','TimeNight','Scene_Load_onLoadSuccess','_cache_weekday','{{%1}}','StartYear','some','_cache_hour','getMinutes','height','PauseEventRunning','dusk','getWeekdayAbbr','Name','replace','MonthAbbr%1','GameTimeOverlay','_daycycleSprite','Overlay%1','addDateTimeHudOptionCommand','WeekendName','createDateTimeHudSprite','value','Tone%1','recordGameTime','setupDateTimeNotetags','loadPicture','realTimeYear','SwAutumn','getTimeTone','TimePM','loadSystem','gameTimeMeridiemFor','checkGameTimeTotalDaysInMonth','processSeasonBattlebackNotetags','WeekdaySizeHeight','getWeekday','description','recordDateTimeSystemSaveTime','dateTimeHud','_cache_daycycle','CheckIllegalPluginParameters','prepareResetStateCounts','weekend','totalWeekdays','ConfigManager_applyData','_lastTime','TimeOffsetY','MinuteOverflow','VisuMZ_2_LightingEffects','DayCycleScaleX','filters','applyVariance','Game_System_initialize','WeekTypeOffsetX','unshift','floor','_baseSprite','call','_gameTime','gameTimeData','Window_ShopBuy_goodsToItem','Show\x20Date\x20&\x20Time','upauseGameTime','gatheringFollowers','MAX_SAFE_INTEGER','createSubSprite','_lastSaveTime','getTimeToneForHour','map','normal','pauseGameTime','isUseTimeTone','_showDateTimeSystemHud','ChangeAllVariables','DayCycleIconDawn','preConvertEscapeCharacters','updateSprites','GameTime_PauseTimeStart','clear','updateSeasonSpriteBitmap','battlebackSpring2','_cache_date'];_0x1c1c=function(){return _0x21eed7;};return _0x1c1c();}PluginManager['registerCommand'](pluginData[_0x30e6d8(0x208)],'GameTime_ChangeDateTo',_0x29ca81=>{const _0x17a7c3=_0x30e6d8;VisuMZ[_0x17a7c3(0x1ea)](_0x29ca81,_0x29ca81);const _0x50115b=_0x29ca81['Year']||0x0,_0x3577e6=_0x29ca81['Month']||0x0,_0x540757=_0x29ca81[_0x17a7c3(0x1e6)]||0x0,_0xaa6afd=_0x29ca81['MonthOverflow'],_0x188e4c=_0x29ca81[_0x17a7c3(0x2d8)];$gameSystem[_0x17a7c3(0x253)]()[_0x17a7c3(0x26e)]=_0x50115b,$gameSystem[_0x17a7c3(0x253)]()[_0x17a7c3(0x1b5)]=_0x3577e6;!_0xaa6afd&&($gameSystem['gameTimeData']()[_0x17a7c3(0x1b5)]=$gameSystem[_0x17a7c3(0x253)]()[_0x17a7c3(0x1b5)][_0x17a7c3(0x26c)](0x1,TimeManager[_0x17a7c3(0x1bc)]()));$gameSystem[_0x17a7c3(0x253)]()[_0x17a7c3(0x1cc)]=_0x540757;if(!_0x188e4c){const _0x2c6038=TimeManager[_0x17a7c3(0x238)]($gameSystem[_0x17a7c3(0x253)]()[_0x17a7c3(0x1b5)],_0x50115b);$gameSystem[_0x17a7c3(0x253)]()[_0x17a7c3(0x1cc)]=$gameSystem[_0x17a7c3(0x253)]()['date'][_0x17a7c3(0x26c)](0x1,_0x2c6038);}$gameSystem[_0x17a7c3(0x1ce)](),$gameSystem[_0x17a7c3(0x1c4)](),TimeManager['synchToGameTime'](),TimeManager[_0x17a7c3(0x22f)](),TimeManager['forceRefreshHUD']();}),PluginManager[_0x30e6d8(0x15d)](pluginData[_0x30e6d8(0x208)],_0x30e6d8(0x157),_0x799bf0=>{const _0x4f7e67=_0x30e6d8;VisuMZ[_0x4f7e67(0x1ea)](_0x799bf0,_0x799bf0);const _0x390d43=_0x799bf0[_0x4f7e67(0x30c)]||0x0,_0x4532e8=_0x799bf0[_0x4f7e67(0x187)],_0x3e5964=TimeManager[_0x4f7e67(0x31d)]();_0x4532e8?$gameSystem['gameTimeData']()[_0x4f7e67(0x1bd)]=_0x390d43%_0x3e5964||_0x3e5964:$gameSystem['gameTimeData']()[_0x4f7e67(0x1bd)]=_0x390d43[_0x4f7e67(0x26c)](0x1,_0x3e5964),TimeManager[_0x4f7e67(0x27f)](),TimeManager[_0x4f7e67(0x22f)](),TimeManager[_0x4f7e67(0x29a)]();}),PluginManager[_0x30e6d8(0x15d)](pluginData[_0x30e6d8(0x208)],_0x30e6d8(0x133),_0x577ce2=>{const _0xda791e=_0x30e6d8;VisuMZ[_0xda791e(0x1ea)](_0x577ce2,_0x577ce2);const _0x5f0b5e=_0x577ce2['Hour']||0x0,_0x1f464a=_0x577ce2['Minute']||0x0,_0x18d43e=_0x577ce2[_0xda791e(0x2de)],_0x103c5c=_0x577ce2[_0xda791e(0x247)];$gameSystem[_0xda791e(0x253)]()[_0xda791e(0x1af)]=_0x5f0b5e;if(!_0x18d43e){const _0x2bd85c=TimeManager[_0xda791e(0xe9)][_0xda791e(0x19a)][_0xda791e(0xed)]-0x1;$gameSystem[_0xda791e(0x253)]()[_0xda791e(0x1af)]=$gameSystem[_0xda791e(0x253)]()[_0xda791e(0x1af)]['clamp'](0x0,_0x2bd85c);}$gameSystem[_0xda791e(0x2d9)](),$gameSystem[_0xda791e(0x253)]()[_0xda791e(0x2ec)]=_0x1f464a;if(!_0x103c5c){const _0x1ea13b=TimeManager[_0xda791e(0xe9)]['timeStruct']['minutesInHour']-0x1;$gameSystem[_0xda791e(0x253)]()['minute']=$gameSystem[_0xda791e(0x253)]()[_0xda791e(0x2ec)]['clamp'](0x0,_0x1ea13b);}$gameSystem[_0xda791e(0x2fc)](),TimeManager[_0xda791e(0x27f)](),TimeManager[_0xda791e(0x22f)](),TimeManager[_0xda791e(0x29a)]();}),PluginManager['registerCommand'](pluginData[_0x30e6d8(0x208)],_0x30e6d8(0x265),_0x59347c=>{const _0x548724=_0x30e6d8;VisuMZ[_0x548724(0x1ea)](_0x59347c,_0x59347c),$gameSystem['pauseGameTime']();}),PluginManager[_0x30e6d8(0x15d)](pluginData['name'],_0x30e6d8(0x2e7),_0x78c039=>{const _0x328e7a=_0x30e6d8;VisuMZ[_0x328e7a(0x1ea)](_0x78c039,_0x78c039),$gameSystem[_0x328e7a(0x256)]();}),PluginManager['registerCommand'](pluginData[_0x30e6d8(0x208)],_0x30e6d8(0x2c6),_0x1c0cc0=>{const _0x47c767=_0x30e6d8;VisuMZ[_0x47c767(0x1ea)](_0x1c0cc0,_0x1c0cc0);const _0x3d6808=TimeManager['_gameTime'];if(_0x1c0cc0['VarYear']){const _0x2c72c2=_0x1c0cc0[_0x47c767(0x11d)],_0x3393ef=_0x3d6808[_0x47c767(0x26e)];$gameVariables[_0x47c767(0x286)](_0x2c72c2,_0x3393ef);}if(_0x1c0cc0['VarMonth']){const _0x20fb3c=_0x1c0cc0['VarMonth'],_0x3e732f=_0x3d6808['month'];$gameVariables['setValue'](_0x20fb3c,_0x3e732f);}if(_0x1c0cc0[_0x47c767(0x170)]){const _0x47c17e=_0x1c0cc0[_0x47c767(0x170)],_0xb1a725=_0x3d6808['date'];$gameVariables[_0x47c767(0x286)](_0x47c17e,_0xb1a725);}if(_0x1c0cc0['VarFullDate']){const _0x49ea23=_0x1c0cc0[_0x47c767(0x186)],_0x56644f=_0x3d6808[_0x47c767(0x149)];$gameVariables['setValue'](_0x49ea23,_0x56644f);}if(_0x1c0cc0[_0x47c767(0x1d3)]){const _0xf5762a=_0x1c0cc0[_0x47c767(0x1d3)],_0x1a7201=_0x3d6808[_0x47c767(0x1bd)];$gameVariables[_0x47c767(0x286)](_0xf5762a,_0x1a7201);}if(_0x1c0cc0[_0x47c767(0x176)]){const _0x2b3d16=_0x1c0cc0['VarHour'],_0x3647c7=_0x3d6808[_0x47c767(0x1af)];$gameVariables['setValue'](_0x2b3d16,_0x3647c7);}if(_0x1c0cc0[_0x47c767(0x2e4)]){const _0x25c397=_0x1c0cc0[_0x47c767(0x2e4)],_0x25ea54=_0x3d6808[_0x47c767(0x2ec)];$gameVariables['setValue'](_0x25c397,_0x25ea54);}if(_0x1c0cc0['VarFullTime']){const _0xf7cd24=_0x1c0cc0[_0x47c767(0x106)],_0x17e009=_0x3d6808[_0x47c767(0x1fb)];$gameVariables[_0x47c767(0x286)](_0xf7cd24,_0x17e009);}}),PluginManager[_0x30e6d8(0x15d)](pluginData[_0x30e6d8(0x208)],_0x30e6d8(0x13b),_0x2ff729=>{const _0x23e123=_0x30e6d8;VisuMZ[_0x23e123(0x1ea)](_0x2ff729,_0x2ff729);const _0x409acd=_0x2ff729[_0x23e123(0x16f)];$gameSystem['changeMsPerGameTimeMinute'](_0x409acd);}),PluginManager[_0x30e6d8(0x15d)](pluginData[_0x30e6d8(0x208)],_0x30e6d8(0x2fa),_0x3bb020=>{const _0x1b0ded=_0x30e6d8;VisuMZ['ConvertParams'](_0x3bb020,_0x3bb020);const _0x298733=VisuMZ[_0x1b0ded(0x2a3)][_0x1b0ded(0x336)][_0x1b0ded(0x12e)][_0x1b0ded(0x16f)];$gameSystem[_0x1b0ded(0x129)](_0x298733);}),PluginManager[_0x30e6d8(0x15d)](pluginData['name'],_0x30e6d8(0x2f4),_0x1bb8fd=>{const _0x161ad9=_0x30e6d8;VisuMZ[_0x161ad9(0x1ea)](_0x1bb8fd,_0x1bb8fd);const _0x477b7f=TimeManager['_realTime'];if(_0x1bb8fd[_0x161ad9(0x11d)]){const _0x111dcf=_0x1bb8fd[_0x161ad9(0x11d)],_0x268704=_0x477b7f[_0x161ad9(0x26e)];$gameVariables[_0x161ad9(0x286)](_0x111dcf,_0x268704);}if(_0x1bb8fd[_0x161ad9(0x1a6)]){const _0x4859b2=_0x1bb8fd[_0x161ad9(0x1a6)],_0x440696=_0x477b7f[_0x161ad9(0x1b5)];$gameVariables[_0x161ad9(0x286)](_0x4859b2,_0x440696);}if(_0x1bb8fd['VarDate']){const _0x127fc2=_0x1bb8fd[_0x161ad9(0x170)],_0xc962d8=_0x477b7f[_0x161ad9(0x1cc)];$gameVariables[_0x161ad9(0x286)](_0x127fc2,_0xc962d8);}if(_0x1bb8fd['VarFullDate']){const _0xd15338=_0x1bb8fd[_0x161ad9(0x186)],_0x20d559=_0x477b7f['fullDate'];$gameVariables[_0x161ad9(0x286)](_0xd15338,_0x20d559);}if(_0x1bb8fd[_0x161ad9(0x1d3)]){const _0x2b918=_0x1bb8fd[_0x161ad9(0x1d3)],_0x4f2d5f=_0x477b7f[_0x161ad9(0x1bd)];$gameVariables[_0x161ad9(0x286)](_0x2b918,_0x4f2d5f);}if(_0x1bb8fd['VarHour']){const _0x53c94f=_0x1bb8fd[_0x161ad9(0x176)],_0x35f3ad=_0x477b7f['hour'];$gameVariables[_0x161ad9(0x286)](_0x53c94f,_0x35f3ad);}if(_0x1bb8fd[_0x161ad9(0x2e4)]){const _0x26736e=_0x1bb8fd[_0x161ad9(0x2e4)],_0x44b518=_0x477b7f[_0x161ad9(0x2ec)];$gameVariables[_0x161ad9(0x286)](_0x26736e,_0x44b518);}if(_0x1bb8fd['VarSecond']){const _0x3e74a9=_0x1bb8fd[_0x161ad9(0x2ed)],_0x57e960=_0x477b7f['second'];$gameVariables[_0x161ad9(0x286)](_0x3e74a9,_0x57e960);}if(_0x1bb8fd[_0x161ad9(0x106)]){const _0x1c55ec=_0x1bb8fd[_0x161ad9(0x106)],_0x160522=_0x477b7f[_0x161ad9(0x1fb)];$gameVariables[_0x161ad9(0x286)](_0x1c55ec,_0x160522);}}),PluginManager[_0x30e6d8(0x15d)](pluginData['name'],'HudShowHide',_0x233a76=>{const _0x4b4e9c=_0x30e6d8;VisuMZ[_0x4b4e9c(0x1ea)](_0x233a76,_0x233a76);const _0xa0cbfb=_0x233a76[_0x4b4e9c(0x1df)];$gameSystem[_0x4b4e9c(0x2b6)](_0xa0cbfb);}),VisuMZ[_0x30e6d8(0x2a3)][_0x30e6d8(0x151)]={'Timeless':/<TIME SYS(?:|TEM): NONE>/i,'GameTime':/<TIME SYS(?:|TEM): GAME>/i,'RealTime':/<TIME SYS(?:|TEM): REAL>/i,'NoTimeTone':/<NO TIME (?:TINT|TONE)>/i,'TimeTone':/<TIME (?:TINT|TONE)>/i,'ShowHud':/<SHOW DATE TIME HUD>/i,'HideHud':/<HIDE DATE TIME HUD>/i,'pauseGameTime':/<PAUSE GAME TIME>/i,'bypassTilesetSwap':/<BYPASS TILESET SWAP>/i,'battlebackSpring1':/<SPRING BATTLEBACK1:[ ](.*)>/i,'battlebackSpring2':/<SPRING BATTLEBACK2:[ ](.*)>/i,'battlebackSummer1':/<SUMMER BATTLEBACK1:[ ](.*)>/i,'battlebackSummer2':/<SUMMER BATTLEBACK2:[ ](.*)>/i,'battlebackAutumn1':/<AUTUMN BATTLEBACK1:[ ](.*)>/i,'battlebackAutumn2':/<AUTUMN BATTLEBACK2:[ ](.*)>/i,'battlebackWinter1':/<WINTER BATTLEBACK1:[ ](.*)>/i,'battlebackWinter2':/<WINTER BATTLEBACK2:[ ](.*)>/i,'regionBattlebacks':{'spring':/<SPRING REGION (\d+) BATTLEBACK(\d+):[ ](.*)>/gi,'summer':/<SUMMER REGION (\d+) BATTLEBACK(\d+):[ ](.*)>/gi,'autumn':/<AUTUMN REGION (\d+) BATTLEBACK(\d+):[ ](.*)>/gi,'winter':/<WINTER REGION (\d+) BATTLEBACK(\d+):[ ](.*)>/gi},'tilesetSpring':/<SPRING SWAP TO:[ ](\d+)>/i,'tilesetSummer':/<SUMMER SWAP TO:[ ](\d+)>/i,'tilesetAutumn':/<AUTUMN SWAP TO:[ ](\d+)>/i,'tilesetWinter':/<WINTER SWAP TO:[ ](\d+)>/i,'tilesetDawn':/<DAWN SWAP TO:[ ](\d+)>/i,'tilesetDay':/<DAY SWAP TO:[ ](\d+)>/i,'tilesetDusk':/<DUSK SWAP TO:[ ](\d+)>/i,'tilesetNight':/<NIGHT SWAP TO:[ ](\d+)>/i,'shopBuyCondition':/<SHOP BUY (.*):[ ](.*?)>/gi,'shopPriceCondition':/<SHOP PRICE (.*):[ ](\d+)([%％])>/gi,'skillRequireCond':/<REQUIRE (.*):[ ](.*?)>/gi,'skillDmgCond':/<(?:DAMAGE|DMG|HEAL|HEALING) IF (.*):[ ](\d+)([%％])>/gi,'skillCostCond':/<(.*) COST IF (.*):[ ](\d+)([%％])>/gi,'stateTurnsCond':/<TURNS IF (.*):[ ]([\+\-]\d+)>/gi,'troopEncounterCond':/<ENCOUNTER (.*):[ ](.*?)>/gi},VisuMZ[_0x30e6d8(0x2a3)][_0x30e6d8(0x27d)]=Scene_Boot[_0x30e6d8(0x315)][_0x30e6d8(0x122)],Scene_Boot['prototype'][_0x30e6d8(0x122)]=function(){const _0x4ea33f=_0x30e6d8;VisuMZ[_0x4ea33f(0x2a3)][_0x4ea33f(0x27d)][_0x4ea33f(0x251)](this),VisuMZ['DateTimeSystem'][_0x4ea33f(0xd4)](),VisuMZ['DateTimeSystem'][_0x4ea33f(0x240)]();},VisuMZ['DateTimeSystem']['BufferPluginParameters']=function(){const _0x209e64=_0x30e6d8,_0x1060aa=VisuMZ[_0x209e64(0x2a3)][_0x209e64(0x336)],_0x3d618c=_0x1060aa['GameTimeGeneral'];_0x3d618c[_0x209e64(0x13f)]=_0x3d618c[_0x209e64(0x294)][_0x209e64(0x11f)],_0x3d618c['Months'][_0x209e64(0x24e)]({}),_0x3d618c[_0x209e64(0x243)]=_0x3d618c[_0x209e64(0x185)][_0x209e64(0x11f)],_0x3d618c[_0x209e64(0x185)][_0x209e64(0x24e)]({});},VisuMZ[_0x30e6d8(0x2a3)]['CheckIllegalPluginParameters']=function(){const _0x42f479=_0x30e6d8,_0x373142=VisuMZ['DateTimeSystem'][_0x42f479(0x336)],_0x57199c=_0x373142[_0x42f479(0x1b2)]||{},_0x44e612=_0x373142[_0x42f479(0x116)]||{},_0x27a283=[_0x42f479(0x11d),_0x42f479(0x1a6),_0x42f479(0x170),'VarFullDate',_0x42f479(0x1d3),_0x42f479(0x176),'VarMinute',_0x42f479(0x2ed),_0x42f479(0x106)],_0x1f718c=_0x27a283[_0x42f479(0x25c)](_0x552e09=>_0x57199c[_0x552e09])['remove'](0x0)[_0x42f479(0x145)](null)[_0x42f479(0x145)](undefined),_0x50d585=_0x27a283[_0x42f479(0x25c)](_0x4be19a=>_0x44e612[_0x4be19a])[_0x42f479(0x145)](0x0)[_0x42f479(0x145)](null)[_0x42f479(0x145)](undefined);_0x1f718c['some'](_0x536843=>_0x50d585['includes'](_0x536843))&&(alert(_0x42f479(0x163)),SceneManager[_0x42f479(0x32b)]());const _0x786506=[_0x42f479(0x14f),_0x42f479(0x154),'SwAutumn',_0x42f479(0x1bf),'SwWeekday',_0x42f479(0xd8),_0x42f479(0xee),_0x42f479(0x2c9),_0x42f479(0x298),_0x42f479(0x114)],_0x38c79b=_0x786506['map'](_0x28f3f8=>_0x57199c[_0x28f3f8])[_0x42f479(0x145)](0x0)[_0x42f479(0x145)](null)['remove'](undefined),_0x1e83d3=_0x786506[_0x42f479(0x25c)](_0x32baf7=>_0x44e612[_0x32baf7])['remove'](0x0)[_0x42f479(0x145)](null)[_0x42f479(0x145)](undefined);_0x38c79b[_0x42f479(0x21d)](_0x1f5209=>_0x1e83d3[_0x42f479(0x174)](_0x1f5209))&&(alert('⚠️⚠️⚠️\x20WARNING!!!\x20⚠️⚠️⚠️\x0a\x0aGame\x20Time\x20Switch\x20Plugin\x20Parameters\x20cannot\x20equal\x20Real\x20Time\x20Switch\x20Plugin\x20Parameters!\x20Make\x20them\x20different!'),SceneManager[_0x42f479(0x32b)]());};function TimeManager(){const _0xbc7332=_0x30e6d8;throw new Error(_0xbc7332(0x273));}TimeManager['msLimit']=0x14,VisuMZ[_0x30e6d8(0x2a3)][_0x30e6d8(0x19e)]=Scene_Boot[_0x30e6d8(0x315)][_0x30e6d8(0x119)],Scene_Boot[_0x30e6d8(0x315)][_0x30e6d8(0x119)]=function(){const _0x29b1f4=_0x30e6d8;VisuMZ[_0x29b1f4(0x2a3)]['Scene_Boot_start'][_0x29b1f4(0x251)](this),TimeManager[_0x29b1f4(0x10d)](),TimeManager[_0x29b1f4(0x1cb)]();},TimeManager[_0x30e6d8(0xe9)]={'timeStruct':{'minutesInHour':VisuMZ[_0x30e6d8(0x2a3)][_0x30e6d8(0x336)][_0x30e6d8(0x12e)]['minutesInHour']??0x3c,'hoursInDay':VisuMZ[_0x30e6d8(0x2a3)][_0x30e6d8(0x336)][_0x30e6d8(0x12e)][_0x30e6d8(0x33a)]??0x18,'dawnHours':VisuMZ['DateTimeSystem'][_0x30e6d8(0x336)][_0x30e6d8(0x12e)][_0x30e6d8(0x2ee)]??[0x4,0x5,0x6],'dayHours':VisuMZ[_0x30e6d8(0x2a3)][_0x30e6d8(0x336)][_0x30e6d8(0x12e)]['DayHours']??[0x7,0x8,0x9,0xa,0xb,0xc,0xd,0xe,0xf,0x10,0x11],'duskHours':VisuMZ[_0x30e6d8(0x2a3)][_0x30e6d8(0x336)][_0x30e6d8(0x12e)][_0x30e6d8(0x308)]??[0x12,0x13,0x14],'nightHours':VisuMZ[_0x30e6d8(0x2a3)][_0x30e6d8(0x336)][_0x30e6d8(0x12e)][_0x30e6d8(0x30d)]??[0x15,0x16,0x17,0x0,0x1,0x2,0x3]},'pauseConditions':{'eventRunning':VisuMZ[_0x30e6d8(0x2a3)][_0x30e6d8(0x336)][_0x30e6d8(0x12e)][_0x30e6d8(0x221)]??!![],'moveRouteForcing':VisuMZ[_0x30e6d8(0x2a3)][_0x30e6d8(0x336)][_0x30e6d8(0x12e)]['PauseMoveRouteForcing']??!![],'gatheringFollowers':VisuMZ[_0x30e6d8(0x2a3)][_0x30e6d8(0x336)][_0x30e6d8(0x12e)][_0x30e6d8(0x15e)]??!![],'vehicleEnterExit':VisuMZ[_0x30e6d8(0x2a3)]['Settings']['GameTimeGeneral']['PauseVehicleEntry']??!![]},'roundMinutes':VisuMZ[_0x30e6d8(0x2a3)][_0x30e6d8(0x336)][_0x30e6d8(0x12e)]['roundMinutesTo10']??!![],'saveLoadVarID':VisuMZ[_0x30e6d8(0x2a3)][_0x30e6d8(0x336)]['RealTimeGeneral'][_0x30e6d8(0x333)]??0x0},TimeManager[_0x30e6d8(0x17f)]=function(){const _0x21a421=_0x30e6d8;return $gameSystem[_0x21a421(0x253)]();},TimeManager[_0x30e6d8(0x10d)]=function(){const _0xddd8f5=_0x30e6d8;this[_0xddd8f5(0x209)]();},TimeManager[_0x30e6d8(0x209)]=function(_0x40757d){const _0x7cdc09=_0x30e6d8;if(_0x40757d!==undefined){if(_0x40757d!==$gameSystem[_0x7cdc09(0x253)]()['msPerMinute'])return;}this[_0x7cdc09(0x2d7)]()&&this[_0x7cdc09(0x126)]();this[_0x7cdc09(0x252)]===undefined&&this[_0x7cdc09(0x22f)]();this[_0x7cdc09(0x2a4)]();const _0x2bb8d7=Math[_0x7cdc09(0x17e)]($gameSystem['gameTimeData']()[_0x7cdc09(0x16f)]||TimeManager[_0x7cdc09(0x16b)]);setTimeout(TimeManager[_0x7cdc09(0x209)][_0x7cdc09(0x13c)](this,_0x2bb8d7),Math[_0x7cdc09(0x17e)](_0x2bb8d7,TimeManager['msLimit']));},TimeManager['canUpdateGameTime']=function(){const _0x697d5e=_0x30e6d8;if(!$gameMap)return![];if(!$gameMap[_0x697d5e(0xe4)]())return![];if(!SceneManager[_0x697d5e(0x289)]())return![];if($gameMap[_0x697d5e(0x13e)]())return![];if(!this['meetsGameTimeUpdateCompatibilityConditions']())return![];if(!this[_0x697d5e(0x2b3)]())return![];return!![];},TimeManager[_0x30e6d8(0x104)]=function(){const _0x1097fe=_0x30e6d8;if(Imported[_0x1097fe(0xf9)]){if(SceneManager[_0x1097fe(0x206)][_0x1097fe(0x103)])return![];}return!![];},TimeManager['meetsGameTimeUpdateParameterConditions']=function(){const _0x1ac48d=_0x30e6d8,_0x2497a9=TimeManager['GameTimeSettings'][_0x1ac48d(0xef)];if(_0x2497a9[_0x1ac48d(0xf0)]&&$gameMap[_0x1ac48d(0x1d1)]())return![];if(_0x2497a9[_0x1ac48d(0x2eb)]&&$gamePlayer[_0x1ac48d(0x109)]())return![];if(_0x2497a9[_0x1ac48d(0x257)]&&$gamePlayer[_0x1ac48d(0x166)]())return![];if(_0x2497a9['vehicleEnterExit']&&($gamePlayer[_0x1ac48d(0x314)]||$gamePlayer['_vehicleGettingOff']))return![];return!![];},TimeManager['processGameTimeUpdate']=function(){const _0x412daa=_0x30e6d8;$gameSystem['updateGameTimeData'](),this['synchToGameTime'](),this[_0x412daa(0x22f)]();},TimeManager[_0x30e6d8(0x27f)]=function(){const _0x4b5cf3=_0x30e6d8,_0x1180cb=$gameSystem[_0x4b5cf3(0x253)](),_0x409eba=TimeManager[_0x4b5cf3(0xe9)]['timeStruct'];this[_0x4b5cf3(0x245)]={'year':_0x1180cb[_0x4b5cf3(0x26e)],'month':_0x1180cb[_0x4b5cf3(0x1b5)],'date':_0x1180cb[_0x4b5cf3(0x1cc)],'weekday':_0x1180cb['weekday']||TimeManager[_0x4b5cf3(0x31d)](),'hour':_0x1180cb['hour'],'hoursInDay':_0x409eba[_0x4b5cf3(0xed)],'nextHour':(_0x1180cb[_0x4b5cf3(0x1af)]+0x1)%_0x409eba[_0x4b5cf3(0xed)],'minute':_0x1180cb[_0x4b5cf3(0x2ec)],'minutesInHour':_0x409eba['minutesInHour'],'second':0x0};},TimeManager['recordGameTime']=function(){const _0x115f2a=_0x30e6d8,_0xde8c79=$gameSystem['gameTimeData'](),_0x3a00ea=TimeManager[_0x115f2a(0xe9)][_0x115f2a(0x19a)],_0x6266e6=_0x115f2a(0x140)[_0x115f2a(0x123)](_0xde8c79['year'],_0xde8c79[_0x115f2a(0x1b5)][_0x115f2a(0x29d)](0x2),_0xde8c79[_0x115f2a(0x1cc)][_0x115f2a(0x29d)](0x2)),_0x5646dd='%1%2%3'[_0x115f2a(0x123)](_0xde8c79[_0x115f2a(0x1af)],_0xde8c79[_0x115f2a(0x2ec)]['padZero'](0x2),'00');this['_gameTime']={'year':_0xde8c79['year'],'month':_0xde8c79[_0x115f2a(0x1b5)],'date':_0xde8c79[_0x115f2a(0x1cc)],'weekday':_0xde8c79[_0x115f2a(0x1bd)]||TimeManager['getGameTimeTotalWeekdays'](),'hour':_0xde8c79[_0x115f2a(0x1af)],'hoursInDay':_0x3a00ea[_0x115f2a(0xed)],'nextHour':(_0xde8c79[_0x115f2a(0x1af)]+0x1)%_0x3a00ea[_0x115f2a(0xed)],'minute':_0xde8c79['minute'],'minutesInHour':_0x3a00ea['minutesInHour'],'second':0x0,'fullDate':_0x6266e6,'fullTime':_0x5646dd};},TimeManager[_0x30e6d8(0x2a4)]=function(){const _0x37407f=_0x30e6d8;$gameSwitches&&VisuMZ[_0x37407f(0x2a3)]['ChangeAllSwitches'](![]),$gameVariables&&VisuMZ['DateTimeSystem'][_0x37407f(0x261)](![]);},TimeManager['checkGameTimeTotalDaysInMonth']=function(_0x460304,_0x297aa6){const _0x5a6412=_0x30e6d8,_0x589303=VisuMZ[_0x5a6412(0x2a3)]['Settings'][_0x5a6412(0x12e)],_0x1d9e88=_0x589303['Months'][_0x460304];let _0x53c5af=_0x1d9e88[_0x5a6412(0x2c2)];return _0x1d9e88[_0x5a6412(0x213)]&&VisuMZ['DateTimeSystem'][_0x5a6412(0x2dd)](_0x297aa6)&&(_0x53c5af+=0x1),_0x53c5af;},VisuMZ['DateTimeSystem']['CheckGameTimeLeapYear']=function(_0x4aad2b){const _0x4841b7=_0x30e6d8;if(VisuMZ[_0x4841b7(0x2a3)]['Settings'][_0x4841b7(0x12e)]['LeapYearCalc'])return VisuMZ[_0x4841b7(0x2a3)][_0x4841b7(0x336)][_0x4841b7(0x12e)][_0x4841b7(0x29c)][_0x4841b7(0x251)](this,_0x4aad2b);return _0x4aad2b%0x190===0x0||_0x4aad2b%0x64!==0x0&&_0x4aad2b%0x4===0x0;},TimeManager[_0x30e6d8(0x1cb)]=function(){const _0x507743=_0x30e6d8;this[_0x507743(0x155)]=new Date(),this['updateRealTime']();},TimeManager[_0x30e6d8(0x1ae)]=function(){const _0x498634=_0x30e6d8;this[_0x498634(0x155)]=new Date(),$gameMap&&$gameMap[_0x498634(0x330)]()&&this[_0x498634(0x2a8)](),this[_0x498634(0xe1)](),this[_0x498634(0x2c0)](),setTimeout(TimeManager[_0x498634(0x1ae)][_0x498634(0x13c)](this),0x3e8);},TimeManager[_0x30e6d8(0x2a8)]=function(){const _0x125ff4=_0x30e6d8;!this['_date']&&TimeManager[_0x125ff4(0x1cb)](),this[_0x125ff4(0x245)]={'year':this['_date']['getFullYear'](),'month':this['_date'][_0x125ff4(0x2be)]()+0x1,'date':this[_0x125ff4(0x155)]['getDate'](),'weekday':this[_0x125ff4(0x155)]['getDay']()%0x7||0x7,'hour':this[_0x125ff4(0x155)][_0x125ff4(0x282)](),'hoursInDay':0x18,'nextHour':(this[_0x125ff4(0x155)][_0x125ff4(0x282)]()+0x1)%0x18,'minute':this[_0x125ff4(0x155)]['getMinutes'](),'minutesInHour':0x3c,'second':this[_0x125ff4(0x155)]['getSeconds']()};},TimeManager[_0x30e6d8(0xe1)]=function(){const _0x212c21=_0x30e6d8,_0x59ada9=_0x212c21(0x140)[_0x212c21(0x123)](this[_0x212c21(0x155)][_0x212c21(0x327)](),Number(this['_date'][_0x212c21(0x2be)]()+0x1)[_0x212c21(0x29d)](0x2),Number(this[_0x212c21(0x155)][_0x212c21(0x17b)]())[_0x212c21(0x29d)](0x2)),_0xf4bbd4='%1%2%3'[_0x212c21(0x123)](Number(this[_0x212c21(0x155)][_0x212c21(0x282)]()),Number(this[_0x212c21(0x155)][_0x212c21(0x21f)]())[_0x212c21(0x29d)](0x2),Number(this[_0x212c21(0x155)][_0x212c21(0x2d5)]())['padZero'](0x2));this[_0x212c21(0x11c)]={'year':this[_0x212c21(0x155)][_0x212c21(0x327)](),'month':this[_0x212c21(0x155)][_0x212c21(0x2be)]()+0x1,'date':this[_0x212c21(0x155)][_0x212c21(0x17b)](),'weekday':this['_date'][_0x212c21(0x1dc)]()%0x7||0x7,'hour':this[_0x212c21(0x155)][_0x212c21(0x282)](),'minute':this[_0x212c21(0x155)][_0x212c21(0x21f)](),'second':this[_0x212c21(0x155)][_0x212c21(0x2d5)](),'fullDate':_0x59ada9,'fullTime':_0xf4bbd4};},TimeManager[_0x30e6d8(0x2c0)]=function(){const _0x20dca4=_0x30e6d8;$gameSwitches&&VisuMZ[_0x20dca4(0x2a3)][_0x20dca4(0x2f0)](!![]),$gameVariables&&VisuMZ['DateTimeSystem'][_0x20dca4(0x261)](!![]);},TimeManager[_0x30e6d8(0xcf)]=function(){const _0x27f706=_0x30e6d8;if(!this[_0x27f706(0x245)])return 0x0;return this['_lastTime'][_0x27f706(0x26e)];},TimeManager[_0x30e6d8(0x2be)]=function(){const _0x19bf8f=_0x30e6d8;if(!this[_0x19bf8f(0x245)])return 0x0;return this[_0x19bf8f(0x245)][_0x19bf8f(0x1b5)];},TimeManager[_0x30e6d8(0x17b)]=function(){const _0x4ded9a=_0x30e6d8;if(!this[_0x4ded9a(0x245)])return 0x0;return this[_0x4ded9a(0x245)][_0x4ded9a(0x1cc)];},TimeManager[_0x30e6d8(0x23b)]=function(){const _0x1c54a7=_0x30e6d8;if(!this[_0x1c54a7(0x245)])return 0x0;return this[_0x1c54a7(0x245)]['weekday'];},TimeManager[_0x30e6d8(0x1f0)]=function(){const _0x4dbe60=_0x30e6d8;if(!this[_0x4dbe60(0x245)])return 0x0;return this['_lastTime'][_0x4dbe60(0x1af)];},TimeManager['getNextHour']=function(){const _0xf7d9cd=_0x30e6d8;if(!this[_0xf7d9cd(0x245)])return 0x1;return this['_lastTime'][_0xf7d9cd(0x1dd)];},TimeManager[_0x30e6d8(0x1e0)]=function(){if(!this['_lastTime'])return 0x18;return this['_lastTime']['hoursInDay'];},TimeManager['getMinute']=function(){const _0x27c3ca=_0x30e6d8;if(!this[_0x27c3ca(0x245)])return 0x0;let _0x44945b=this['_lastTime'][_0x27c3ca(0x2ec)];return $gameMap&&$gameMap['isGameTime']()&&(TimeManager[_0x27c3ca(0xe9)][_0x27c3ca(0x1aa)]&&(_0x44945b=Math[_0x27c3ca(0x24f)](_0x44945b/0xa)*0xa)),_0x44945b;},TimeManager[_0x30e6d8(0x290)]=function(){const _0x51879c=_0x30e6d8;if(!this[_0x51879c(0x245)])return 0x0;return this[_0x51879c(0x245)][_0x51879c(0x2ec)];},TimeManager[_0x30e6d8(0x2cd)]=function(){const _0x9f06e6=_0x30e6d8;if(!this['_lastTime'])return 0x0;return this[_0x9f06e6(0x245)][_0x9f06e6(0x26b)];},TimeManager[_0x30e6d8(0x32f)]=function(){const _0x327e61=_0x30e6d8;if(!this['_lastTime'])return 0x0;return this['_lastTime'][_0x327e61(0x144)];},TimeManager[_0x30e6d8(0x1e4)]=function(_0x5533b7,_0xe6bafd){const _0x8ac995=_0x30e6d8;return TimeManager[_0x8ac995(0x238)](_0x5533b7,_0xe6bafd);},TimeManager[_0x30e6d8(0x1bc)]=function(){const _0x3aecc4=_0x30e6d8;return VisuMZ[_0x3aecc4(0x2a3)]['Settings']['GameTimeGeneral']['totalMonths'];},TimeManager['getGameTimeMonthData']=function(_0x5c9c89){const _0x5a4a8e=_0x30e6d8;return VisuMZ[_0x5a4a8e(0x2a3)][_0x5a4a8e(0x336)][_0x5a4a8e(0x12e)][_0x5a4a8e(0x294)][_0x5c9c89]||{};},TimeManager[_0x30e6d8(0x31d)]=function(){const _0x8918a3=_0x30e6d8;return VisuMZ[_0x8918a3(0x2a3)][_0x8918a3(0x336)][_0x8918a3(0x12e)][_0x8918a3(0x243)];},TimeManager[_0x30e6d8(0xda)]=function(_0x18d50b){const _0xd9762f=_0x30e6d8;return VisuMZ[_0xd9762f(0x2a3)][_0xd9762f(0x336)][_0xd9762f(0x12e)][_0xd9762f(0x185)][_0x18d50b]||{};},TimeManager[_0x30e6d8(0x2cb)]=function(){const _0x416c36=_0x30e6d8,_0x126983=this['getMonth']();if($gameMap['isRealTime']()){const _0x41ecde=VisuMZ[_0x416c36(0x2a3)][_0x416c36(0x336)][_0x416c36(0x287)];if(_0x41ecde[_0x416c36(0x1b4)]&&_0x41ecde[_0x416c36(0x1b4)][_0x416c36(0x174)](_0x126983))return 0x1;else{if(_0x41ecde[_0x416c36(0x16d)]&&_0x41ecde[_0x416c36(0x16d)][_0x416c36(0x174)](_0x126983))return 0x2;else{if(_0x41ecde[_0x416c36(0x2ba)]&&_0x41ecde['AutumnMonths'][_0x416c36(0x174)](_0x126983))return 0x3;else{if(_0x41ecde[_0x416c36(0x190)]&&_0x41ecde[_0x416c36(0x190)][_0x416c36(0x174)](_0x126983))return 0x4;}}}}else{if($gameMap['isGameTime']()){const _0x4f24a7=VisuMZ['DateTimeSystem'][_0x416c36(0x336)][_0x416c36(0x12e)],_0x287889=_0x4f24a7['Months'][_0x126983]||{};if(_0x287889['Season'])return[_0x416c36(0x2a2),_0x416c36(0x1a5),_0x416c36(0x329),_0x416c36(0x1be),_0x416c36(0x31c)][_0x416c36(0x148)](_0x287889[_0x416c36(0x1da)]);}}return 0x0;},TimeManager['checkWeekdayType']=function(){const _0x47091d=_0x30e6d8,_0x3b1485=this[_0x47091d(0x23b)]();if($gameMap[_0x47091d(0x330)]()){const _0x8b2e96=VisuMZ['DateTimeSystem'][_0x47091d(0x336)][_0x47091d(0x287)];if(_0x8b2e96[_0x47091d(0x185)]&&_0x8b2e96[_0x47091d(0x185)][_0x47091d(0x174)](_0x3b1485))return 0x1;else{if(_0x8b2e96[_0x47091d(0x331)]&&_0x8b2e96['Weekends'][_0x47091d(0x174)](_0x3b1485))return 0x2;}}else{if($gameMap[_0x47091d(0xe4)]()){const _0x35d4f7=VisuMZ[_0x47091d(0x2a3)][_0x47091d(0x336)][_0x47091d(0x12e)],_0x193442=_0x35d4f7[_0x47091d(0x185)][_0x3b1485]||{};if(_0x193442[_0x47091d(0x210)])return[_0x47091d(0x2a2),_0x47091d(0x1bd),_0x47091d(0x242)][_0x47091d(0x148)](_0x193442[_0x47091d(0x210)]);}}return 0x0;},TimeManager[_0x30e6d8(0x2ab)]=function(){const _0x386bdd=_0x30e6d8,_0x15a198=this['getHour']();if($gameMap[_0x386bdd(0x330)]()){const _0x11a21d=VisuMZ[_0x386bdd(0x2a3)][_0x386bdd(0x336)][_0x386bdd(0x287)];if(_0x11a21d[_0x386bdd(0x2ee)]&&_0x11a21d['DawnHours']['includes'](_0x15a198))return 0x1;else{if(_0x11a21d[_0x386bdd(0x1fc)]&&_0x11a21d[_0x386bdd(0x1fc)][_0x386bdd(0x174)](_0x15a198))return 0x2;else{if(_0x11a21d[_0x386bdd(0x308)]&&_0x11a21d[_0x386bdd(0x308)]['includes'](_0x15a198))return 0x3;else{if(_0x11a21d[_0x386bdd(0x30d)]&&_0x11a21d[_0x386bdd(0x30d)][_0x386bdd(0x174)](_0x15a198))return 0x4;}}}}else{if($gameMap['isGameTime']()){const _0x3cdfad=VisuMZ['DateTimeSystem']['Settings'][_0x386bdd(0x12e)];if(_0x3cdfad['DawnHours']&&_0x3cdfad['DawnHours'][_0x386bdd(0x174)](_0x15a198))return 0x1;else{if(_0x3cdfad[_0x386bdd(0x1fc)]&&_0x3cdfad[_0x386bdd(0x1fc)][_0x386bdd(0x174)](_0x15a198))return 0x2;else{if(_0x3cdfad[_0x386bdd(0x308)]&&_0x3cdfad[_0x386bdd(0x308)][_0x386bdd(0x174)](_0x15a198))return 0x3;else{if(_0x3cdfad['NightHours']&&_0x3cdfad[_0x386bdd(0x30d)][_0x386bdd(0x174)](_0x15a198))return 0x4;}}}}}return 0x0;},TimeManager[_0x30e6d8(0x29a)]=function(){const _0x3de7b5=_0x30e6d8;if(!SceneManager[_0x3de7b5(0x289)]())return;const _0x19e51f=SceneManager[_0x3de7b5(0x206)];if(!_0x19e51f)return;const _0x109556=_0x19e51f['_dateTimeHudSprite'];if(!_0x109556)return;_0x109556[_0x3de7b5(0x15f)]();},ConfigManager[_0x30e6d8(0x23e)]=!![],VisuMZ[_0x30e6d8(0x2a3)][_0x30e6d8(0x2cc)]=ConfigManager[_0x30e6d8(0x1d5)],ConfigManager[_0x30e6d8(0x1d5)]=function(){const _0x4f36bd=_0x30e6d8,_0x11d6aa=VisuMZ[_0x4f36bd(0x2a3)][_0x4f36bd(0x2cc)]['call'](this);return _0x11d6aa['dateTimeHud']=this['dateTimeHud'],_0x11d6aa;},VisuMZ['DateTimeSystem'][_0x30e6d8(0x244)]=ConfigManager[_0x30e6d8(0xcd)],ConfigManager[_0x30e6d8(0xcd)]=function(_0x2cddda){const _0x3f58e3=_0x30e6d8;VisuMZ['DateTimeSystem'][_0x3f58e3(0x244)][_0x3f58e3(0x251)](this,_0x2cddda),this[_0x3f58e3(0x285)](_0x2cddda,_0x3f58e3(0x23e),!![]),_0x3f58e3(0x23e)in _0x2cddda?this[_0x3f58e3(0x23e)]=_0x2cddda['dateTimeHud']:this[_0x3f58e3(0x23e)]=!![];},TextManager[_0x30e6d8(0x2e8)]={'game':VisuMZ[_0x30e6d8(0x2a3)][_0x30e6d8(0x336)][_0x30e6d8(0x274)],'real':VisuMZ[_0x30e6d8(0x2a3)]['Settings']['RealTimeVocab'],'yearFmt':VisuMZ[_0x30e6d8(0x2a3)][_0x30e6d8(0x336)][_0x30e6d8(0x1e7)][_0x30e6d8(0x1a4)]},TextManager[_0x30e6d8(0x189)]=function(_0x437475){const _0x38a9fb=_0x30e6d8;if($gameMap[_0x38a9fb(0x330)]())return TextManager[_0x38a9fb(0x2e8)]['real'][_0x38a9fb(0x1e8)[_0x38a9fb(0x123)](_0x437475)];else{if($gameMap[_0x38a9fb(0xe4)]()){const _0x416b3c=TimeManager['getMonth'](),_0x4b63e2=TimeManager[_0x38a9fb(0xd7)](_0x416b3c);return _0x4b63e2['Name']||_0x38a9fb(0x312);}}return'';},TextManager['getMonthAbbr']=function(_0x2b953b){const _0x2d9783=_0x30e6d8;if($gameMap[_0x2d9783(0x330)]())return TextManager[_0x2d9783(0x2e8)][_0x2d9783(0x1de)][_0x2d9783(0x226)[_0x2d9783(0x123)](_0x2b953b)];else{if($gameMap[_0x2d9783(0xe4)]()){const _0x34bfad=TimeManager[_0x2d9783(0x2be)](),_0x11f217=TimeManager[_0x2d9783(0xd7)](_0x34bfad);return _0x11f217[_0x2d9783(0x2fb)]||'Error';}}return'';},TextManager[_0x30e6d8(0x28b)]=function(_0x1b0cdf){const _0x336a9d=_0x30e6d8;if($gameMap[_0x336a9d(0x330)]())return TextManager[_0x336a9d(0x2e8)][_0x336a9d(0x1de)]['WeekdayFull%1'[_0x336a9d(0x123)](_0x1b0cdf)];else{if($gameMap[_0x336a9d(0xe4)]()){const _0x237bd5=TimeManager[_0x336a9d(0x23b)](),_0x58571f=TimeManager[_0x336a9d(0xda)](_0x237bd5);return _0x58571f[_0x336a9d(0x224)]||_0x336a9d(0x312);}}return'';},TextManager[_0x30e6d8(0x223)]=function(_0x1604ba){const _0x38f26f=_0x30e6d8;if($gameMap['isRealTime']())return TextManager[_0x38f26f(0x2e8)][_0x38f26f(0x1de)][_0x38f26f(0x2b8)[_0x38f26f(0x123)](_0x1604ba)];else{if($gameMap[_0x38f26f(0xe4)]()){const _0x3eec26=TimeManager['getWeekday'](),_0x5c9bf2=TimeManager[_0x38f26f(0xda)](_0x3eec26);return _0x5c9bf2['Abbr']||'Error';}}return'';},TextManager[_0x30e6d8(0x2f6)]=function(_0x5ce0ce){const _0x2a2124=_0x30e6d8;if($gameMap[_0x2a2124(0x330)]())return Number(_0x5ce0ce);else{if($gameMap[_0x2a2124(0xe4)]())return Number(_0x5ce0ce);}return 0x0;},TextManager[_0x30e6d8(0x29b)]=function(_0x2d335d){const _0x3b5664=_0x30e6d8;if($gameMap[_0x3b5664(0x330)]()){const _0x10a89a=0x18,_0x6d0759=Math[_0x3b5664(0x32d)](_0x10a89a/0x2);return Number(_0x2d335d%_0x6d0759||_0x6d0759);}else{if($gameMap[_0x3b5664(0xe4)]()){const _0x433991=TimeManager[_0x3b5664(0xe9)][_0x3b5664(0x19a)][_0x3b5664(0xed)],_0xdf033b=Math[_0x3b5664(0x32d)](_0x433991/0x2);return _0x2d335d<_0xdf033b?Number(_0x2d335d%_0xdf033b||Math[_0x3b5664(0x24f)](_0x433991/0x2)):Number(_0x2d335d%_0xdf033b||Math['ceil'](_0x433991/0x2));}}return 0x0;},TextManager[_0x30e6d8(0x2a6)]=function(_0x5b76e6){const _0x491599=_0x30e6d8;if($gameMap['isRealTime']())return TextManager['realTimeMeridiemFor'](_0x5b76e6);else{if($gameMap[_0x491599(0xe4)]())return TextManager['gameTimeMeridiemFor'](_0x5b76e6);}return'';},TextManager[_0x30e6d8(0x276)]=function(_0x5212c6){const _0x2e9a8c=_0x30e6d8,_0x5a2a5a=TimeManager[_0x2e9a8c(0x252)][_0x2e9a8c(0x26e)],_0x4650f4=String(_0x5212c6?_0x5a2a5a%0x64:_0x5a2a5a);return Imported[_0x2e9a8c(0x16a)]?'{{%1}}'['format'](_0x4650f4):_0x4650f4;},TextManager[_0x30e6d8(0x135)]=function(_0x53b326){const _0x495ec0=_0x30e6d8,_0x517d1d=TimeManager[_0x495ec0(0x252)][_0x495ec0(0x1b5)];if(_0x53b326==='number')return String(_0x517d1d);else{if(_0x53b326===_0x495ec0(0x137)){const _0x7d0c08=Number(_0x517d1d)['padZero'](0x2);return Imported[_0x495ec0(0x16a)]?_0x495ec0(0x21b)[_0x495ec0(0x123)](_0x7d0c08):_0x7d0c08;}else{if(_0x53b326===_0x495ec0(0x181)){const _0x513e07=VisuMZ[_0x495ec0(0x2a3)][_0x495ec0(0x336)][_0x495ec0(0x12e)][_0x495ec0(0x294)];if(!_0x513e07[_0x517d1d])return'';return _0x513e07[_0x517d1d]['Abbr'];}else{const _0x69701a=VisuMZ['DateTimeSystem']['Settings'][_0x495ec0(0x12e)]['Months'];if(!_0x69701a[_0x517d1d])return'';return _0x69701a[_0x517d1d][_0x495ec0(0x224)];}}}},TextManager[_0x30e6d8(0x2ad)]=function(){const _0x3a77d7=_0x30e6d8,_0x3a8ee9=TimeManager['_gameTime'][_0x3a77d7(0x1b5)],_0x5f82af=VisuMZ[_0x3a77d7(0x2a3)]['Settings']['GameTimeGeneral'][_0x3a77d7(0x294)];if(!_0x5f82af[_0x3a8ee9])return'';if(_0x5f82af[_0x3a8ee9][_0x3a77d7(0x1da)]===_0x3a77d7(0x1a5))return TextManager['DATE_TIME_SYSTEM'][_0x3a77d7(0x2ce)][_0x3a77d7(0x14a)];else{if(_0x5f82af[_0x3a8ee9]['Season']==='summer')return TextManager[_0x3a77d7(0x2e8)][_0x3a77d7(0x2ce)][_0x3a77d7(0x2b9)];else{if(_0x5f82af[_0x3a8ee9][_0x3a77d7(0x1da)]===_0x3a77d7(0x1be))return TextManager[_0x3a77d7(0x2e8)][_0x3a77d7(0x2ce)][_0x3a77d7(0x1ab)];else return _0x5f82af[_0x3a8ee9][_0x3a77d7(0x1da)]===_0x3a77d7(0x31c)?TextManager[_0x3a77d7(0x2e8)][_0x3a77d7(0x2ce)][_0x3a77d7(0x217)]:'';}}},TextManager['gameTimeDate']=function(_0x5410f2){const _0x2b1f19=_0x30e6d8,_0x188c25=TimeManager['_gameTime'][_0x2b1f19(0x1cc)],_0x234f8a=_0x5410f2?Number(_0x188c25)['padZero'](0x2):String(_0x188c25);return Imported['VisuMZ_0_CoreEngine']?_0x2b1f19(0x21b)[_0x2b1f19(0x123)](_0x234f8a):_0x234f8a;},TextManager[_0x30e6d8(0x1d7)]=function(_0x509153){const _0x13ec15=_0x30e6d8,_0x40831e=VisuMZ[_0x13ec15(0x2a3)]['Settings'][_0x13ec15(0x12e)][_0x13ec15(0x243)];let _0x3103fa=TimeManager[_0x13ec15(0x252)][_0x13ec15(0x1bd)];_0x3103fa=_0x3103fa%_0x40831e||_0x40831e;const _0x348bdf=VisuMZ[_0x13ec15(0x2a3)][_0x13ec15(0x336)][_0x13ec15(0x12e)][_0x13ec15(0x185)];if(!_0x348bdf[_0x3103fa])return'';return _0x509153?_0x348bdf[_0x3103fa][_0x13ec15(0x2fb)]:_0x348bdf[_0x3103fa]['Name'];},TextManager[_0x30e6d8(0x202)]=function(){const _0x443267=_0x30e6d8,_0x56d7e6=VisuMZ[_0x443267(0x2a3)][_0x443267(0x336)][_0x443267(0x12e)]['totalWeekdays'];let _0x46b123=TimeManager['_gameTime'][_0x443267(0x1bd)];_0x46b123=_0x46b123%_0x56d7e6||_0x56d7e6;const _0x4dba01=VisuMZ[_0x443267(0x2a3)][_0x443267(0x336)][_0x443267(0x12e)][_0x443267(0x185)];if(!_0x4dba01[_0x46b123])return'';if(_0x4dba01[_0x46b123]['WeekdayType']===_0x443267(0x1bd))return TextManager[_0x443267(0x2e8)][_0x443267(0x2ce)]['WeekdayName'];else return _0x4dba01[_0x46b123][_0x443267(0x210)]===_0x443267(0x242)?TextManager['DATE_TIME_SYSTEM'][_0x443267(0x2ce)][_0x443267(0x22b)]:'';},TextManager[_0x30e6d8(0x14e)]=function(_0x267924){const _0x476a9c=_0x30e6d8,_0x2423f8=TimeManager[_0x476a9c(0xe9)][_0x476a9c(0x19a)][_0x476a9c(0xed)],_0x569802=Math['ceil'](_0x2423f8/0x2),_0x2157e1=TimeManager[_0x476a9c(0x252)][_0x476a9c(0x1af)];let _0x51aa61='';if(_0x267924==='military')_0x51aa61=String(_0x2157e1);else{if(_0x267924==='military\x20pad')_0x51aa61=Number(_0x2157e1)[_0x476a9c(0x29d)](0x2);else{if(_0x267924===_0x476a9c(0x137))_0x2157e1<_0x569802?_0x51aa61=Number(_0x2157e1%_0x569802||Math[_0x476a9c(0x24f)](_0x2423f8/0x2))[_0x476a9c(0x29d)](0x2):_0x51aa61=Number(_0x2157e1%_0x569802||Math[_0x476a9c(0x32d)](_0x2423f8/0x2))[_0x476a9c(0x29d)](0x2);else return _0x2157e1<_0x569802?Number(_0x2157e1%_0x569802||Math[_0x476a9c(0x24f)](_0x2423f8/0x2)):Number(_0x2157e1%_0x569802||Math[_0x476a9c(0x32d)](_0x2423f8/0x2));}}return Imported[_0x476a9c(0x16a)]?_0x476a9c(0x21b)['format'](_0x51aa61):_0x51aa61;},TextManager[_0x30e6d8(0xd2)]=function(_0x5140f6){const _0x72539e=_0x30e6d8,_0x25548d=TimeManager[_0x72539e(0x252)]['minute'],_0xdfd73f=_0x5140f6?Number(_0x25548d)['padZero'](0x2):String(_0x25548d);return Imported[_0x72539e(0x16a)]?'{{%1}}'[_0x72539e(0x123)](_0xdfd73f):_0xdfd73f;},TextManager['gameTimeSecond']=function(_0x31addf){const _0x3e241a=_0x30e6d8,_0x57f992=TimeManager[_0x3e241a(0x252)][_0x3e241a(0x144)],_0x376e27=_0x31addf?Number(_0x57f992)[_0x3e241a(0x29d)](0x2):String(_0x57f992);return Imported[_0x3e241a(0x16a)]?_0x3e241a(0x21b)[_0x3e241a(0x123)](_0x376e27):_0x376e27;},TextManager[_0x30e6d8(0x237)]=function(_0x2c2be1){const _0x44d701=_0x30e6d8,_0x315935=Math[_0x44d701(0x32d)](TimeManager[_0x44d701(0xe9)][_0x44d701(0x19a)][_0x44d701(0xed)]/0x2);return _0x2c2be1<_0x315935?TextManager[_0x44d701(0x2e8)]['game'][_0x44d701(0x324)]:TextManager[_0x44d701(0x2e8)]['game'][_0x44d701(0x235)];},TextManager[_0x30e6d8(0x2bd)]=function(){const _0x29e29d=_0x30e6d8,_0x1f0faf=TimeManager['_gameTime']['hour'];return this[_0x29e29d(0x237)](_0x1f0faf);},TextManager[_0x30e6d8(0x2e0)]=function(){const _0x1f2a5b=_0x30e6d8,_0xb400f6=TimeManager[_0x1f2a5b(0x252)]['hour'],_0x3dd406=VisuMZ['DateTimeSystem'][_0x1f2a5b(0x336)][_0x1f2a5b(0x12e)];if(_0x3dd406[_0x1f2a5b(0x2ee)]&&_0x3dd406[_0x1f2a5b(0x2ee)]['includes'](_0xb400f6))return TextManager['DATE_TIME_SYSTEM'][_0x1f2a5b(0x1de)][_0x1f2a5b(0x112)];else{if(_0x3dd406[_0x1f2a5b(0x1fc)]&&_0x3dd406['DayHours'][_0x1f2a5b(0x174)](_0xb400f6))return TextManager['DATE_TIME_SYSTEM'][_0x1f2a5b(0x1de)][_0x1f2a5b(0x1b1)];else{if(_0x3dd406['DuskHours']&&_0x3dd406[_0x1f2a5b(0x308)][_0x1f2a5b(0x174)](_0xb400f6))return TextManager[_0x1f2a5b(0x2e8)][_0x1f2a5b(0x1de)][_0x1f2a5b(0x1fd)];else return _0x3dd406[_0x1f2a5b(0x30d)]&&_0x3dd406[_0x1f2a5b(0x30d)][_0x1f2a5b(0x174)](_0xb400f6)?TextManager['DATE_TIME_SYSTEM']['real'][_0x1f2a5b(0x218)]:'';}}},TextManager[_0x30e6d8(0x232)]=function(_0x5194a8){const _0x581aa9=_0x30e6d8,_0x39799d=TimeManager['_realTime'][_0x581aa9(0x26e)],_0x28ea3c=String(_0x5194a8?_0x39799d%0x64:_0x39799d);return Imported[_0x581aa9(0x16a)]?'{{%1}}'['format'](_0x28ea3c):_0x28ea3c;},TextManager[_0x30e6d8(0x26d)]=function(_0x324250){const _0x425cc3=_0x30e6d8,_0x5eb0c2=TimeManager[_0x425cc3(0x11c)]['month'];if(_0x324250===_0x425cc3(0x300))return String(_0x5eb0c2);else{if(_0x324250===_0x425cc3(0x137)){const _0x21cc2c=Number(_0x5eb0c2)[_0x425cc3(0x29d)](0x2);return Imported[_0x425cc3(0x16a)]?'{{%1}}'[_0x425cc3(0x123)](_0x21cc2c):_0x21cc2c;}else return _0x324250===_0x425cc3(0x181)?TextManager['DATE_TIME_SYSTEM'][_0x425cc3(0x1de)][_0x425cc3(0x226)[_0x425cc3(0x123)](_0x5eb0c2)]:TextManager[_0x425cc3(0x2e8)][_0x425cc3(0x1de)]['MonthFull%1'[_0x425cc3(0x123)](_0x5eb0c2)];}},TextManager[_0x30e6d8(0x171)]=function(){const _0x35f8f5=_0x30e6d8,_0x3f7719=TimeManager['_realTime'][_0x35f8f5(0x1b5)],_0x108524=VisuMZ[_0x35f8f5(0x2a3)][_0x35f8f5(0x336)]['RealTimeGeneral'];if(_0x108524[_0x35f8f5(0x1b4)]&&_0x108524[_0x35f8f5(0x1b4)][_0x35f8f5(0x174)](_0x3f7719))return TextManager[_0x35f8f5(0x2e8)][_0x35f8f5(0x1de)][_0x35f8f5(0x14a)];else{if(_0x108524['SummerMonths']&&_0x108524[_0x35f8f5(0x16d)][_0x35f8f5(0x174)](_0x3f7719))return TextManager[_0x35f8f5(0x2e8)][_0x35f8f5(0x1de)][_0x35f8f5(0x2b9)];else{if(_0x108524[_0x35f8f5(0x2ba)]&&_0x108524[_0x35f8f5(0x2ba)][_0x35f8f5(0x174)](_0x3f7719))return TextManager[_0x35f8f5(0x2e8)]['real'][_0x35f8f5(0x1ab)];else return _0x108524[_0x35f8f5(0x190)]&&_0x108524[_0x35f8f5(0x190)]['includes'](_0x3f7719)?TextManager[_0x35f8f5(0x2e8)][_0x35f8f5(0x1de)][_0x35f8f5(0x217)]:'';}}},TextManager[_0x30e6d8(0xdc)]=function(_0x129153){const _0x528add=_0x30e6d8,_0x107ddc=TimeManager[_0x528add(0x11c)][_0x528add(0x1cc)],_0x555a53=_0x129153?Number(_0x107ddc)[_0x528add(0x29d)](0x2):String(_0x107ddc);return Imported[_0x528add(0x16a)]?'{{%1}}'[_0x528add(0x123)](_0x555a53):_0x555a53;},TextManager[_0x30e6d8(0x20c)]=function(_0x479d56){const _0x4bd4aa=_0x30e6d8;let _0x1fea60=TimeManager[_0x4bd4aa(0x11c)][_0x4bd4aa(0x1bd)];return _0x1fea60=_0x1fea60%0x7||0x7,_0x479d56?TextManager[_0x4bd4aa(0x2e8)][_0x4bd4aa(0x1de)][_0x4bd4aa(0x2b8)[_0x4bd4aa(0x123)](_0x1fea60)]:TextManager[_0x4bd4aa(0x2e8)][_0x4bd4aa(0x1de)][_0x4bd4aa(0x1f6)[_0x4bd4aa(0x123)](_0x1fea60)];},TextManager[_0x30e6d8(0x1fe)]=function(){const _0x4ae64c=_0x30e6d8;let _0x5dd824=TimeManager[_0x4ae64c(0x11c)][_0x4ae64c(0x1bd)];const _0x45f5de=VisuMZ[_0x4ae64c(0x2a3)]['Settings'][_0x4ae64c(0x287)];if(_0x45f5de[_0x4ae64c(0x185)]&&_0x45f5de['Weekdays'][_0x4ae64c(0x174)](_0x5dd824))return TextManager[_0x4ae64c(0x2e8)][_0x4ae64c(0x1de)]['WeekdayName'];else return _0x45f5de[_0x4ae64c(0x331)]&&_0x45f5de[_0x4ae64c(0x331)][_0x4ae64c(0x174)](_0x5dd824)?TextManager[_0x4ae64c(0x2e8)][_0x4ae64c(0x1de)][_0x4ae64c(0x22b)]:'';},TextManager['realTimeHour']=function(_0x343951){const _0x556af=_0x30e6d8,_0x2ed0f7=TimeManager[_0x556af(0x11c)][_0x556af(0x1af)];let _0x2f064c='';if(_0x343951===_0x556af(0x310))_0x2f064c=String(_0x2ed0f7);else{if(_0x343951===_0x556af(0xd3))_0x2f064c=Number(_0x2ed0f7)[_0x556af(0x29d)](0x2);else _0x343951===_0x556af(0x137)?_0x2f064c=Number(_0x2ed0f7%0xc||0xc)['padZero'](0x2):_0x2f064c=String(_0x2ed0f7%0xc||0xc);}return Imported[_0x556af(0x16a)]?'{{%1}}'[_0x556af(0x123)](_0x2f064c):_0x2f064c;},TextManager[_0x30e6d8(0x2e2)]=function(_0xa1835b){const _0x333473=_0x30e6d8,_0x87a2e7=TimeManager['_realTime']['minute'],_0x114375=_0xa1835b?Number(_0x87a2e7)[_0x333473(0x29d)](0x2):String(_0x87a2e7);return Imported[_0x333473(0x16a)]?'{{%1}}'[_0x333473(0x123)](_0x114375):_0x114375;},TextManager[_0x30e6d8(0xf4)]=function(_0x1e8c07){const _0x409218=_0x30e6d8,_0x382cfc=TimeManager['_realTime'][_0x409218(0x144)],_0x96eeaf=_0x1e8c07?Number(_0x382cfc)[_0x409218(0x29d)](0x2):String(_0x382cfc);return Imported[_0x409218(0x16a)]?_0x409218(0x21b)[_0x409218(0x123)](_0x96eeaf):_0x96eeaf;},TextManager[_0x30e6d8(0x113)]=function(_0x5b9719){const _0x1fa375=_0x30e6d8;return _0x5b9719<0xc?TextManager[_0x1fa375(0x2e8)][_0x1fa375(0x1de)][_0x1fa375(0x324)]:TextManager[_0x1fa375(0x2e8)]['real'][_0x1fa375(0x235)];},TextManager[_0x30e6d8(0x191)]=function(){const _0x559338=_0x30e6d8,_0x369e6e=TimeManager['_realTime'][_0x559338(0x1af)];return this[_0x559338(0x113)](_0x369e6e);},TextManager[_0x30e6d8(0x1ed)]=function(){const _0x2b558f=_0x30e6d8,_0x1b5f3b=TimeManager[_0x2b558f(0x11c)][_0x2b558f(0x1af)],_0x166745=VisuMZ['DateTimeSystem'][_0x2b558f(0x336)][_0x2b558f(0x287)];if(_0x166745[_0x2b558f(0x2ee)]&&_0x166745[_0x2b558f(0x2ee)][_0x2b558f(0x174)](_0x1b5f3b))return TextManager[_0x2b558f(0x2e8)][_0x2b558f(0x1de)][_0x2b558f(0x112)];else{if(_0x166745[_0x2b558f(0x1fc)]&&_0x166745[_0x2b558f(0x1fc)][_0x2b558f(0x174)](_0x1b5f3b))return TextManager[_0x2b558f(0x2e8)][_0x2b558f(0x1de)][_0x2b558f(0x1b1)];else{if(_0x166745[_0x2b558f(0x308)]&&_0x166745[_0x2b558f(0x308)][_0x2b558f(0x174)](_0x1b5f3b))return TextManager[_0x2b558f(0x2e8)][_0x2b558f(0x1de)][_0x2b558f(0x1fd)];else return _0x166745[_0x2b558f(0x30d)]&&_0x166745[_0x2b558f(0x30d)][_0x2b558f(0x174)](_0x1b5f3b)?TextManager[_0x2b558f(0x2e8)][_0x2b558f(0x1de)][_0x2b558f(0x218)]:'';}}},Game_System['DATE_TIME_SYSTEM']={'starting':{'year':VisuMZ[_0x30e6d8(0x2a3)][_0x30e6d8(0x336)][_0x30e6d8(0x12e)][_0x30e6d8(0x21c)]??0x1,'month':VisuMZ[_0x30e6d8(0x2a3)][_0x30e6d8(0x336)][_0x30e6d8(0x12e)]['StartMonth']??0x1,'date':VisuMZ[_0x30e6d8(0x2a3)][_0x30e6d8(0x336)][_0x30e6d8(0x12e)][_0x30e6d8(0x136)]??0x1,'weekday':VisuMZ['DateTimeSystem'][_0x30e6d8(0x336)][_0x30e6d8(0x12e)][_0x30e6d8(0x13a)]??0x1,'hour':VisuMZ[_0x30e6d8(0x2a3)][_0x30e6d8(0x336)][_0x30e6d8(0x12e)][_0x30e6d8(0x1c2)]??0x8,'minute':VisuMZ[_0x30e6d8(0x2a3)][_0x30e6d8(0x336)][_0x30e6d8(0x12e)]['StartMinute']??0x0,'msPerMinute':VisuMZ[_0x30e6d8(0x2a3)]['Settings'][_0x30e6d8(0x12e)][_0x30e6d8(0x16f)]??0x3e8}},VisuMZ['DateTimeSystem']['Game_System_initialize']=Game_System[_0x30e6d8(0x315)]['initialize'],Game_System[_0x30e6d8(0x315)][_0x30e6d8(0x141)]=function(){const _0x2f5ffb=_0x30e6d8;VisuMZ['DateTimeSystem'][_0x2f5ffb(0x24c)][_0x2f5ffb(0x251)](this),this[_0x2f5ffb(0x199)](),this[_0x2f5ffb(0x27c)](),this[_0x2f5ffb(0xce)]();},Game_System[_0x30e6d8(0x315)][_0x30e6d8(0x199)]=function(){const _0x34a813=_0x30e6d8;this[_0x34a813(0x260)]=!![];},Game_System['prototype']['isDateTimeSystemHudVisible']=function(){const _0x20a60c=_0x30e6d8;if(this[_0x20a60c(0x260)]===undefined)this['initDateTimeSystemSettings']();return this[_0x20a60c(0x260)];},Game_System[_0x30e6d8(0x315)][_0x30e6d8(0x2b6)]=function(_0x5a23db){const _0x42bf14=_0x30e6d8;if(this['_showDateTimeSystemHud']===undefined)this[_0x42bf14(0x199)]();this[_0x42bf14(0x260)]=_0x5a23db;},Game_System[_0x30e6d8(0x315)][_0x30e6d8(0x27c)]=function(){const _0x1bb409=_0x30e6d8,_0x3b340f=Game_System['DATE_TIME_SYSTEM'][_0x1bb409(0x19d)];this[_0x1bb409(0x252)]={'year':_0x3b340f['year'],'month':_0x3b340f['month'],'date':_0x3b340f[_0x1bb409(0x1cc)],'weekday':_0x3b340f['weekday'],'hour':_0x3b340f['hour'],'minute':_0x3b340f[_0x1bb409(0x2ec)],'msPerMinute':Math[_0x1bb409(0x17e)](_0x3b340f[_0x1bb409(0x16f)],TimeManager['msLimit']),'paused':![]};},Game_System['prototype'][_0x30e6d8(0x253)]=function(){const _0x89f50a=_0x30e6d8;if(this['_gameTime']===undefined)this[_0x89f50a(0x27c)]();return this[_0x89f50a(0x252)];},Game_System[_0x30e6d8(0x315)][_0x30e6d8(0x1e1)]=function(){const _0x192977=_0x30e6d8;this[_0x192977(0x1bb)](0x1);},Game_System[_0x30e6d8(0x315)][_0x30e6d8(0x1bb)]=function(_0x199741){const _0x42be8a=_0x30e6d8,_0x47586c=this[_0x42be8a(0x253)]();_0x47586c[_0x42be8a(0x2ec)]+=_0x199741,this[_0x42be8a(0x2fc)]();},Game_System[_0x30e6d8(0x315)][_0x30e6d8(0x2fc)]=function(){const _0x2af59b=_0x30e6d8,_0x881aca=this[_0x2af59b(0x253)](),_0x5bdf29=TimeManager[_0x2af59b(0xe9)]['timeStruct'];_0x881aca[_0x2af59b(0x2ec)]>=_0x5bdf29[_0x2af59b(0x26b)]&&(_0x881aca[_0x2af59b(0x1af)]+=Math[_0x2af59b(0x24f)](_0x881aca[_0x2af59b(0x2ec)]/_0x5bdf29['minutesInHour']),_0x881aca[_0x2af59b(0x2ec)]=_0x881aca[_0x2af59b(0x2ec)]%_0x5bdf29['minutesInHour']),this[_0x2af59b(0x2d9)]();},Game_System[_0x30e6d8(0x315)][_0x30e6d8(0x2d9)]=function(){const _0xa336c8=_0x30e6d8,_0x111bff=this[_0xa336c8(0x253)](),_0x6d524=TimeManager[_0xa336c8(0xe9)]['timeStruct'];if(_0x111bff[_0xa336c8(0x1af)]>=_0x6d524[_0xa336c8(0xed)]){const _0x224fed=Math[_0xa336c8(0x24f)](_0x111bff[_0xa336c8(0x1af)]/_0x6d524[_0xa336c8(0xed)]);this[_0xa336c8(0x309)](_0x224fed),_0x111bff['hour']=_0x111bff['hour']%_0x6d524[_0xa336c8(0xed)];}},Game_System[_0x30e6d8(0x315)][_0x30e6d8(0x309)]=function(_0x520f9c){const _0x5633bb=_0x30e6d8,_0x10101d=this['gameTimeData']();_0x10101d[_0x5633bb(0x1bd)]+=_0x520f9c,_0x10101d['date']+=_0x520f9c,this[_0x5633bb(0x1ad)](),this[_0x5633bb(0x1ce)]();},Game_System[_0x30e6d8(0x315)][_0x30e6d8(0x1ad)]=function(){const _0x36caff=_0x30e6d8,_0x3bd20e=this[_0x36caff(0x253)]();if(_0x3bd20e[_0x36caff(0x1bd)]>TimeManager['getGameTimeTotalWeekdays']()){const _0xd281a2=TimeManager[_0x36caff(0x31d)]();_0x3bd20e[_0x36caff(0x1bd)]=_0x3bd20e[_0x36caff(0x1bd)]%_0xd281a2||_0xd281a2;}},Game_System['prototype']['checkGameTimeDateOverflow']=function(){const _0x1de188=_0x30e6d8,_0x98b861=this[_0x1de188(0x253)]();for(;;){if(_0x98b861[_0x1de188(0x1b5)]>TimeManager['getGameTimeTotalMonths']()){_0x98b861[_0x1de188(0x1b5)]-=TimeManager[_0x1de188(0x1bc)](),_0x98b861['year']+=0x1;continue;}const _0x3f7190=TimeManager[_0x1de188(0x238)](_0x98b861[_0x1de188(0x1b5)],_0x98b861[_0x1de188(0x26e)]);if(_0x98b861[_0x1de188(0x1cc)]>_0x3f7190){_0x98b861['date']-=_0x3f7190,_0x98b861[_0x1de188(0x1b5)]+=0x1;continue;}return;}},Game_System[_0x30e6d8(0x315)][_0x30e6d8(0x129)]=function(_0x414747){const _0x4f42ce=_0x30e6d8,_0x39381e=this['gameTimeData']();if(_0x39381e[_0x4f42ce(0x16f)]===_0x414747)return;_0x39381e[_0x4f42ce(0x16f)]=Math[_0x4f42ce(0x17e)](_0x414747,TimeManager['msLimit']);if(_0x414747===Number[_0x4f42ce(0x258)])return;TimeManager['updateGameTime'](_0x414747);},Game_System[_0x30e6d8(0x315)][_0x30e6d8(0x1eb)]=function(){const _0x3efea6=_0x30e6d8,_0x590087=this[_0x3efea6(0x253)](),_0x6a37bb=_0x590087[_0x3efea6(0x16f)];if(_0x6a37bb===Number[_0x3efea6(0x258)])return;TimeManager[_0x3efea6(0x209)](_0x6a37bb);},VisuMZ[_0x30e6d8(0x2a3)]['Scene_Load_onLoadSuccess']=Scene_Load['prototype'][_0x30e6d8(0x175)],Scene_Load[_0x30e6d8(0x315)][_0x30e6d8(0x175)]=function(){const _0x459861=_0x30e6d8;VisuMZ[_0x459861(0x2a3)][_0x459861(0x219)]['call'](this),TimeManager[_0x459861(0x27f)](),TimeManager[_0x459861(0x22f)]();},Game_System[_0x30e6d8(0x315)]['pauseGameTime']=function(){const _0x4261fa=_0x30e6d8,_0xfff873=this[_0x4261fa(0x253)]();_0xfff873['paused']=!![];},Game_System['prototype'][_0x30e6d8(0x256)]=function(){const _0x426efe=_0x30e6d8,_0x336009=this[_0x426efe(0x253)]();_0x336009[_0x426efe(0x1cd)]=![];},Game_System[_0x30e6d8(0x315)][_0x30e6d8(0x1c4)]=function(){const _0x5eb936=_0x30e6d8,_0x4b4915={'year':Game_System[_0x5eb936(0x2e8)]['starting'][_0x5eb936(0x26e)],'month':Game_System[_0x5eb936(0x2e8)]['starting'][_0x5eb936(0x1b5)],'date':Game_System['DATE_TIME_SYSTEM'][_0x5eb936(0x19d)][_0x5eb936(0x1cc)]},_0x42f452={'year':$gameSystem['gameTimeData']()[_0x5eb936(0x26e)],'month':$gameSystem['gameTimeData']()['month'],'date':$gameSystem['gameTimeData']()[_0x5eb936(0x1cc)]},_0x79eea6=Game_System[_0x5eb936(0x2e8)][_0x5eb936(0x19d)][_0x5eb936(0x1bd)];let _0x2b2971=0x0;VisuMZ[_0x5eb936(0x2a3)][_0x5eb936(0x328)](_0x4b4915,_0x42f452)?_0x2b2971=VisuMZ[_0x5eb936(0x2a3)][_0x5eb936(0x332)](_0x4b4915,_0x42f452):_0x2b2971=-VisuMZ['DateTimeSystem']['calcTotalDaysBetweenDates'](_0x42f452,_0x4b4915);const _0x280c42=TimeManager[_0x5eb936(0x31d)](),_0x37652d=(_0x79eea6+_0x2b2971)%_0x280c42||_0x280c42;$gameSystem[_0x5eb936(0x253)]()[_0x5eb936(0x1bd)]=_0x37652d;},VisuMZ[_0x30e6d8(0x2a3)][_0x30e6d8(0x332)]=function(_0x169086,_0x21d80b){const _0x467b97=_0x30e6d8;let _0x521849=0x0;for(let _0x1727f5=_0x169086[_0x467b97(0x26e)];_0x1727f5<=_0x21d80b[_0x467b97(0x26e)];_0x1727f5++){let _0x2ce619=0x0;if(_0x1727f5===_0x169086[_0x467b97(0x26e)])_0x2ce619=_0x169086['month'];let _0x2f8e00=TimeManager['getGameTimeTotalMonths']()-0x1;if(_0x1727f5===_0x21d80b[_0x467b97(0x26e)])_0x2f8e00=_0x21d80b[_0x467b97(0x1b5)];for(let _0x79f396=_0x2ce619;_0x79f396<=_0x2f8e00;_0x79f396++){let _0x1c8d74=0x0;if(_0x1727f5===_0x169086[_0x467b97(0x26e)]&&_0x79f396===_0x169086[_0x467b97(0x1b5)])_0x1c8d74=_0x169086['date'];let _0x5d50fd=TimeManager['checkGameTimeTotalDaysInMonth'](_0x79f396,_0x1727f5)-0x1;if(_0x1727f5===_0x21d80b[_0x467b97(0x26e)]&&_0x79f396===_0x21d80b[_0x467b97(0x1b5)])_0x5d50fd=_0x21d80b[_0x467b97(0x1cc)];_0x521849+=_0x5d50fd-_0x1c8d74;}}return _0x521849;},VisuMZ[_0x30e6d8(0x2a3)][_0x30e6d8(0x328)]=function(_0x3b1107,_0x593eb1){const _0x5bd64d=_0x30e6d8;if(_0x593eb1[_0x5bd64d(0x26e)]>_0x3b1107[_0x5bd64d(0x26e)])return!![];if(_0x593eb1[_0x5bd64d(0x1b5)]>_0x3b1107['month'])return!![];return _0x593eb1['date']>_0x3b1107['date'];},Game_System[_0x30e6d8(0x315)][_0x30e6d8(0xce)]=function(){const _0x350939=_0x30e6d8;this[_0x350939(0x25a)]=null;},VisuMZ['DateTimeSystem'][_0x30e6d8(0x214)]=Game_System[_0x30e6d8(0x315)][_0x30e6d8(0x124)],Game_System[_0x30e6d8(0x315)][_0x30e6d8(0x124)]=function(){const _0x3fcaff=_0x30e6d8;VisuMZ['DateTimeSystem'][_0x3fcaff(0x214)]['call'](this),Imported[_0x3fcaff(0x1ac)]&&this[_0x3fcaff(0x23d)]();},Game_System[_0x30e6d8(0x315)][_0x30e6d8(0x23d)]=function(){const _0x346b60=_0x30e6d8;this[_0x346b60(0x25a)]=new Date()[_0x346b60(0x1b7)]();},VisuMZ[_0x30e6d8(0x2a3)][_0x30e6d8(0x10e)]=Game_System[_0x30e6d8(0x315)][_0x30e6d8(0x2bc)],Game_System[_0x30e6d8(0x315)][_0x30e6d8(0x2bc)]=function(){const _0x4f4094=_0x30e6d8;VisuMZ[_0x4f4094(0x2a3)][_0x4f4094(0x10e)][_0x4f4094(0x251)](this),Imported[_0x4f4094(0x1ac)]&&this[_0x4f4094(0x15c)]();},Game_System[_0x30e6d8(0x315)]['processDateTimeSystemSaveTimeDifference']=function(){const _0x545d6a=_0x30e6d8;if(!this[_0x545d6a(0x25a)])return;const _0x8f1d25=TimeManager['GameTimeSettings'][_0x545d6a(0x125)];if(_0x8f1d25<=0x0)return;const _0x52f595=new Date()[_0x545d6a(0x1b7)](),_0x37db0d=_0x52f595-this[_0x545d6a(0x25a)],_0x5838f3=Math[_0x545d6a(0x188)](_0x37db0d/(0x3e8*0x3c));$gameVariables&&$gameVariables[_0x545d6a(0x286)](_0x8f1d25,_0x5838f3);},VisuMZ['DateTimeSystem'][_0x30e6d8(0x2f0)]=function(_0x9427b0){const _0x39a846=_0x30e6d8,_0xd2c2e6=_0x9427b0?_0x39a846(0x116):_0x39a846(0x1b2),_0x5cb5a0=VisuMZ[_0x39a846(0x2a3)][_0x39a846(0x336)][_0xd2c2e6];if(!_0x5cb5a0)return;const _0x375b26=_0x9427b0?TimeManager[_0x39a846(0x11c)]:TimeManager[_0x39a846(0x252)];if(!_0x375b26)return;if(_0x9427b0){const _0x4b3679=VisuMZ[_0x39a846(0x2a3)][_0x39a846(0x336)][_0x39a846(0x287)];if(_0x5cb5a0[_0x39a846(0x14f)]&&_0x4b3679[_0x39a846(0x1b4)]){const _0x5d13cd=_0x5cb5a0['SwSpring'],_0xc71a4=_0x4b3679[_0x39a846(0x1b4)][_0x39a846(0x174)](_0x375b26[_0x39a846(0x1b5)]);VisuMZ['DateTimeSystem'][_0x39a846(0x2dc)](_0x5d13cd,_0xc71a4);}if(_0x5cb5a0['SwSummer']&&_0x4b3679[_0x39a846(0x16d)]){const _0x1168c0=_0x5cb5a0[_0x39a846(0x154)],_0x384d10=_0x4b3679[_0x39a846(0x16d)][_0x39a846(0x174)](_0x375b26[_0x39a846(0x1b5)]);VisuMZ[_0x39a846(0x2a3)][_0x39a846(0x2dc)](_0x1168c0,_0x384d10);}if(_0x5cb5a0[_0x39a846(0x233)]&&_0x4b3679[_0x39a846(0x2ba)]){const _0x5829e3=_0x5cb5a0[_0x39a846(0x233)],_0x3de5dc=_0x4b3679[_0x39a846(0x2ba)]['includes'](_0x375b26[_0x39a846(0x1b5)]);VisuMZ[_0x39a846(0x2a3)][_0x39a846(0x2dc)](_0x5829e3,_0x3de5dc);}if(_0x5cb5a0[_0x39a846(0x1bf)]&&_0x4b3679[_0x39a846(0x190)]){const _0x1b7752=_0x5cb5a0[_0x39a846(0x1bf)],_0x5570bc=_0x4b3679[_0x39a846(0x190)][_0x39a846(0x174)](_0x375b26['month']);VisuMZ[_0x39a846(0x2a3)][_0x39a846(0x2dc)](_0x1b7752,_0x5570bc);}if(_0x5cb5a0[_0x39a846(0x17a)]&&_0x4b3679['Weekdays']){const _0x56058a=_0x5cb5a0[_0x39a846(0x17a)],_0x34a70a=_0x4b3679[_0x39a846(0x185)][_0x39a846(0x174)](_0x375b26[_0x39a846(0x1bd)]);VisuMZ[_0x39a846(0x2a3)][_0x39a846(0x2dc)](_0x56058a,_0x34a70a);}if(_0x5cb5a0[_0x39a846(0xd8)]&&_0x4b3679[_0x39a846(0x331)]){const _0x4ac1ac=_0x5cb5a0[_0x39a846(0xd8)],_0x433e58=_0x4b3679[_0x39a846(0x331)]['includes'](_0x375b26[_0x39a846(0x1bd)]);VisuMZ['DateTimeSystem'][_0x39a846(0x2dc)](_0x4ac1ac,_0x433e58);}if(_0x5cb5a0[_0x39a846(0xee)]&&_0x4b3679[_0x39a846(0x2ee)]){const _0x2a5d81=_0x5cb5a0[_0x39a846(0xee)],_0x26caa0=_0x4b3679[_0x39a846(0x2ee)][_0x39a846(0x174)](_0x375b26[_0x39a846(0x1af)]);VisuMZ[_0x39a846(0x2a3)][_0x39a846(0x2dc)](_0x2a5d81,_0x26caa0);}if(_0x5cb5a0[_0x39a846(0x2c9)]&&_0x4b3679[_0x39a846(0x1fc)]){const _0x4a4f6f=_0x5cb5a0[_0x39a846(0x2c9)],_0x33c022=_0x4b3679[_0x39a846(0x1fc)][_0x39a846(0x174)](_0x375b26[_0x39a846(0x1af)]);VisuMZ[_0x39a846(0x2a3)]['ChangeSwitch'](_0x4a4f6f,_0x33c022);}if(_0x5cb5a0['SwDusk']&&_0x4b3679['DuskHours']){const _0x27f3ca=_0x5cb5a0['SwDusk'],_0x46ad4b=_0x4b3679[_0x39a846(0x308)][_0x39a846(0x174)](_0x375b26[_0x39a846(0x1af)]);VisuMZ[_0x39a846(0x2a3)]['ChangeSwitch'](_0x27f3ca,_0x46ad4b);}if(_0x5cb5a0['SwNight']&&_0x4b3679[_0x39a846(0x30d)]){const _0x2ba97d=_0x5cb5a0[_0x39a846(0x114)],_0x14b2c3=_0x4b3679[_0x39a846(0x30d)][_0x39a846(0x174)](_0x375b26[_0x39a846(0x1af)]);VisuMZ[_0x39a846(0x2a3)][_0x39a846(0x2dc)](_0x2ba97d,_0x14b2c3);}}else{const _0x3d6f3a=VisuMZ['DateTimeSystem'][_0x39a846(0x336)]['GameTimeGeneral'],_0x351f51=_0x375b26[_0x39a846(0x1b5)],_0xef42=_0x3d6f3a['Months'][_0x351f51];if(_0xef42){if(_0x5cb5a0[_0x39a846(0x14f)]){const _0x2292cf=_0x5cb5a0['SwSpring'],_0x55c740=_0xef42[_0x39a846(0x1da)]==='spring';VisuMZ[_0x39a846(0x2a3)][_0x39a846(0x2dc)](_0x2292cf,_0x55c740);}if(_0x5cb5a0[_0x39a846(0x154)]){const _0x1139c9=_0x5cb5a0[_0x39a846(0x154)],_0x264f14=_0xef42['Season']===_0x39a846(0x329);VisuMZ[_0x39a846(0x2a3)][_0x39a846(0x2dc)](_0x1139c9,_0x264f14);}if(_0x5cb5a0['SwAutumn']){const _0x2f3df3=_0x5cb5a0['SwAutumn'],_0x50c74a=_0xef42['Season']==='autumn';VisuMZ[_0x39a846(0x2a3)]['ChangeSwitch'](_0x2f3df3,_0x50c74a);}if(_0x5cb5a0[_0x39a846(0x1bf)]){const _0x51b891=_0x5cb5a0[_0x39a846(0x1bf)],_0x86744a=_0xef42['Season']===_0x39a846(0x31c);VisuMZ[_0x39a846(0x2a3)][_0x39a846(0x2dc)](_0x51b891,_0x86744a);}}const _0x5e4bd2=_0x375b26[_0x39a846(0x1bd)],_0xb1a7a1=_0x3d6f3a[_0x39a846(0x185)][_0x5e4bd2];if(_0xb1a7a1){if(_0x5cb5a0[_0x39a846(0x17a)]){const _0x852fa6=_0x5cb5a0[_0x39a846(0x17a)],_0x25ff8e=_0xb1a7a1[_0x39a846(0x210)]===_0x39a846(0x1bd);VisuMZ[_0x39a846(0x2a3)]['ChangeSwitch'](_0x852fa6,_0x25ff8e);}if(_0x5cb5a0[_0x39a846(0xd8)]){const _0x4e52f8=_0x5cb5a0[_0x39a846(0xd8)],_0x2e127a=_0xb1a7a1[_0x39a846(0x210)]===_0x39a846(0x242);VisuMZ[_0x39a846(0x2a3)]['ChangeSwitch'](_0x4e52f8,_0x2e127a);}}if(_0x5cb5a0[_0x39a846(0xee)]&&_0x3d6f3a[_0x39a846(0x2ee)]){const _0xa82227=_0x5cb5a0['SwDawn'],_0x320b67=_0x3d6f3a[_0x39a846(0x2ee)][_0x39a846(0x174)](_0x375b26[_0x39a846(0x1af)]);VisuMZ['DateTimeSystem'][_0x39a846(0x2dc)](_0xa82227,_0x320b67);}if(_0x5cb5a0[_0x39a846(0x2c9)]&&_0x3d6f3a[_0x39a846(0x1fc)]){const _0x879fbe=_0x5cb5a0[_0x39a846(0x2c9)],_0x498470=_0x3d6f3a[_0x39a846(0x1fc)][_0x39a846(0x174)](_0x375b26[_0x39a846(0x1af)]);VisuMZ[_0x39a846(0x2a3)][_0x39a846(0x2dc)](_0x879fbe,_0x498470);}if(_0x5cb5a0[_0x39a846(0x298)]&&_0x3d6f3a[_0x39a846(0x308)]){const _0x429256=_0x5cb5a0[_0x39a846(0x298)],_0x5e5bcf=_0x3d6f3a[_0x39a846(0x308)][_0x39a846(0x174)](_0x375b26[_0x39a846(0x1af)]);VisuMZ['DateTimeSystem'][_0x39a846(0x2dc)](_0x429256,_0x5e5bcf);}if(_0x5cb5a0[_0x39a846(0x114)]&&_0x3d6f3a[_0x39a846(0x30d)]){const _0x24a448=_0x5cb5a0[_0x39a846(0x114)],_0x242995=_0x3d6f3a['NightHours'][_0x39a846(0x174)](_0x375b26[_0x39a846(0x1af)]);VisuMZ['DateTimeSystem'][_0x39a846(0x2dc)](_0x24a448,_0x242995);}}},VisuMZ['DateTimeSystem']['ChangeSwitch']=function(_0x10c8b9,_0x4a8491){const _0x1564db=_0x30e6d8;$gameSwitches[_0x1564db(0x22d)](_0x10c8b9)!==_0x4a8491&&$gameSwitches[_0x1564db(0x286)](_0x10c8b9,_0x4a8491);},VisuMZ['DateTimeSystem'][_0x30e6d8(0x261)]=function(_0x10ed5f){const _0x3fb324=_0x30e6d8,_0x27f7c1=_0x10ed5f?_0x3fb324(0x116):'GameTimeData',_0x3363bf=VisuMZ['DateTimeSystem'][_0x3fb324(0x336)][_0x27f7c1];if(!_0x3363bf)return;const _0x323e86=_0x10ed5f?TimeManager[_0x3fb324(0x11c)]:TimeManager[_0x3fb324(0x252)];if(!_0x323e86)return;if(_0x3363bf[_0x3fb324(0x11d)]){const _0x333a94=_0x3363bf[_0x3fb324(0x11d)],_0x483fa8=_0x323e86['year'];VisuMZ[_0x3fb324(0x2a3)][_0x3fb324(0x271)](_0x333a94,_0x483fa8);}if(_0x3363bf[_0x3fb324(0x1a6)]){const _0x3b2e1e=_0x3363bf['VarMonth'],_0x79eb99=_0x323e86[_0x3fb324(0x1b5)];VisuMZ[_0x3fb324(0x2a3)][_0x3fb324(0x271)](_0x3b2e1e,_0x79eb99);}if(_0x3363bf[_0x3fb324(0x170)]){const _0x36c851=_0x3363bf[_0x3fb324(0x170)],_0xc937b=_0x323e86[_0x3fb324(0x1cc)];VisuMZ[_0x3fb324(0x2a3)][_0x3fb324(0x271)](_0x36c851,_0xc937b);}if(_0x3363bf[_0x3fb324(0x186)]){const _0x11c770=_0x3363bf[_0x3fb324(0x186)],_0x3cb03e=_0x323e86['fullDate'];$gameVariables[_0x3fb324(0x286)](_0x11c770,_0x3cb03e);}if(_0x3363bf['VarWeekday']){const _0x188ea6=_0x3363bf[_0x3fb324(0x1d3)],_0x110c7c=_0x323e86[_0x3fb324(0x1bd)];VisuMZ[_0x3fb324(0x2a3)]['ChangeVariable'](_0x188ea6,_0x110c7c);}if(_0x3363bf[_0x3fb324(0x176)]){const _0x4bad95=_0x3363bf[_0x3fb324(0x176)],_0x314cf6=_0x323e86['hour'];VisuMZ['DateTimeSystem'][_0x3fb324(0x271)](_0x4bad95,_0x314cf6);}if(_0x3363bf[_0x3fb324(0x2e4)]){const _0x91d290=_0x3363bf[_0x3fb324(0x2e4)],_0x4bc11e=_0x323e86[_0x3fb324(0x2ec)];VisuMZ[_0x3fb324(0x2a3)][_0x3fb324(0x271)](_0x91d290,_0x4bc11e);}if(_0x3363bf['VarSecond']){const _0x5e99b6=_0x3363bf[_0x3fb324(0x2ed)],_0x3abae3=_0x10ed5f?_0x323e86[_0x3fb324(0x144)]:0x0;VisuMZ[_0x3fb324(0x2a3)][_0x3fb324(0x271)](_0x5e99b6,_0x3abae3);}if(_0x3363bf[_0x3fb324(0x106)]){const _0x5da74b=_0x3363bf[_0x3fb324(0x106)],_0x1398af=_0x323e86[_0x3fb324(0x1fb)];$gameVariables['setValue'](_0x5da74b,_0x1398af);}},VisuMZ[_0x30e6d8(0x2a3)][_0x30e6d8(0x271)]=function(_0x121ad1,_0x54e8ea){const _0x5f579a=_0x30e6d8;$gameVariables[_0x5f579a(0x22d)](_0x121ad1)!==_0x54e8ea&&$gameVariables[_0x5f579a(0x286)](_0x121ad1,_0x54e8ea);},Game_Screen[_0x30e6d8(0x2e8)]={'gameTone':VisuMZ[_0x30e6d8(0x2a3)]['Settings'][_0x30e6d8(0xfe)],'gameOverlay':VisuMZ[_0x30e6d8(0x2a3)][_0x30e6d8(0x336)][_0x30e6d8(0x227)],'real':VisuMZ[_0x30e6d8(0x2a3)][_0x30e6d8(0x336)][_0x30e6d8(0x1b3)]},VisuMZ[_0x30e6d8(0x2a3)][_0x30e6d8(0x182)]=Game_Screen[_0x30e6d8(0x315)][_0x30e6d8(0x266)],Game_Screen[_0x30e6d8(0x315)]['clear']=function(){const _0x47dcb3=_0x30e6d8;VisuMZ[_0x47dcb3(0x2a3)]['Game_Screen_clear'][_0x47dcb3(0x251)](this),this['clearDateTimeSystem']();},Game_Screen['prototype'][_0x30e6d8(0x32e)]=function(){const _0x5d4d72=_0x30e6d8;$gameTemp[_0x5d4d72(0x10b)]=undefined,$gameTemp[_0x5d4d72(0x1ca)]=undefined,this[_0x5d4d72(0x281)](),this[_0x5d4d72(0x2ff)]();},VisuMZ[_0x30e6d8(0x2a3)]['Game_Screen_update']=Game_Screen[_0x30e6d8(0x315)][_0x30e6d8(0x279)],Game_Screen['prototype'][_0x30e6d8(0x279)]=function(){const _0x480be9=_0x30e6d8;VisuMZ[_0x480be9(0x2a3)]['Game_Screen_update'][_0x480be9(0x251)](this),this[_0x480be9(0x299)]();},Game_Screen[_0x30e6d8(0x315)]['updateDateTimeSystem']=function(){const _0x1022ba=_0x30e6d8;if(!$gameMap){this[_0x1022ba(0x302)]=[0x0,0x0,0x0,0x0],this['_timeOverlay']=_0x1022ba(0x1ff);return;}if($gameMap[_0x1022ba(0x152)]()){this[_0x1022ba(0x302)]=[0x0,0x0,0x0,0x0],this[_0x1022ba(0x142)]=_0x1022ba(0x1ff);return;}if($gameTemp[_0x1022ba(0x10b)]===TimeManager[_0x1022ba(0x1f0)]()&&$gameTemp[_0x1022ba(0x1ca)]===TimeManager[_0x1022ba(0x290)]())return;$gameTemp['_lastHour']=TimeManager[_0x1022ba(0x1f0)](),$gameTemp[_0x1022ba(0x1ca)]=TimeManager['getMinuteRaw'](),Imported[_0x1022ba(0x248)]?this[_0x1022ba(0x323)]():this[_0x1022ba(0xd0)]();},Game_Screen[_0x30e6d8(0x315)][_0x30e6d8(0x281)]=function(){const _0x1c19de=_0x30e6d8;this[_0x1c19de(0x302)]=[0x0,0x0,0x0,0x0];},Game_Screen[_0x30e6d8(0x315)][_0x30e6d8(0x234)]=function(){const _0x409d62=_0x30e6d8;return this['_timeTone']===undefined&&(this[_0x409d62(0x281)](),this[_0x409d62(0xd0)]()),this[_0x409d62(0x302)];},Game_Screen[_0x30e6d8(0x315)][_0x30e6d8(0x25b)]=function(_0x9419b9){const _0x288f64=_0x30e6d8;if($gameMap){if($gameMap['isRealTime']()){const _0x42efca=Game_Screen['DATE_TIME_SYSTEM'][_0x288f64(0x1de)];return _0x42efca[_0x288f64(0x22e)[_0x288f64(0x123)](_0x9419b9)]||[0x0,0x0,0x0,0x0];}else{if($gameMap['isGameTime']()){const _0x171ab2=Game_Screen[_0x288f64(0x2e8)][_0x288f64(0x1a3)];return _0x171ab2[_0x9419b9]||_0x171ab2[_0x171ab2[_0x288f64(0x11f)]-0x1];}}}return[0x0,0x0,0x0,0x0];},Game_Screen[_0x30e6d8(0x315)][_0x30e6d8(0xd0)]=function(){const _0x17aa58=_0x30e6d8,_0x2de1a8=TimeManager['getHour'](),_0x319795=TimeManager[_0x17aa58(0x173)](),_0x3a36bc=TimeManager[_0x17aa58(0x290)](),_0x37756e=TimeManager[_0x17aa58(0x2cd)](),_0x19bd99=_0x3a36bc/_0x37756e,_0x488d1d=this[_0x17aa58(0x25b)](_0x2de1a8),_0x282293=this[_0x17aa58(0x25b)](_0x319795),_0x5860f9=Math['round'](_0x488d1d[0x0]+(_0x282293[0x0]-_0x488d1d[0x0])*_0x19bd99),_0xa4326d=Math['round'](_0x488d1d[0x1]+(_0x282293[0x1]-_0x488d1d[0x1])*_0x19bd99),_0x23e25f=Math[_0x17aa58(0x188)](_0x488d1d[0x2]+(_0x282293[0x2]-_0x488d1d[0x2])*_0x19bd99),_0x321751=Math[_0x17aa58(0x188)](_0x488d1d[0x3]+(_0x282293[0x3]-_0x488d1d[0x3])*_0x19bd99);this[_0x17aa58(0x302)]=[_0x5860f9,_0xa4326d,_0x23e25f,_0x321751];},Game_Screen[_0x30e6d8(0x315)][_0x30e6d8(0x2ff)]=function(){const _0x1ae2a2=_0x30e6d8;this[_0x1ae2a2(0x142)]=_0x1ae2a2(0x1ff);},Game_Screen[_0x30e6d8(0x315)]['getTimeOverlay']=function(){const _0x12f99a=_0x30e6d8;return this[_0x12f99a(0x142)]===undefined&&(this[_0x12f99a(0x2ff)](),this['updateTimeOverlay']()),this[_0x12f99a(0x142)];},Game_Screen[_0x30e6d8(0x315)][_0x30e6d8(0x31e)]=function(_0x54dd62){const _0x4de31a=_0x30e6d8;if($gameMap){if($gameMap[_0x4de31a(0x330)]()){const _0x2bd968=Game_Screen[_0x4de31a(0x2e8)][_0x4de31a(0x1de)];return _0x2bd968[_0x4de31a(0x229)[_0x4de31a(0x123)](_0x54dd62)]||_0x4de31a(0x1ff);}else{if($gameMap[_0x4de31a(0xe4)]()){const _0x4c149c=Game_Screen[_0x4de31a(0x2e8)][_0x4de31a(0x29e)];return _0x4c149c[_0x54dd62]||_0x4c149c[_0x4c149c[_0x4de31a(0x11f)]-0x1];}}}return _0x4de31a(0x1ff);},Game_Screen[_0x30e6d8(0x315)]['updateTimeOverlay']=function(){const _0x1fec06=_0x30e6d8,_0xb68570=TimeManager['getHour'](),_0x29545c=TimeManager[_0x1fec06(0x173)](),_0x22c088=TimeManager[_0x1fec06(0x290)](),_0x491730=TimeManager[_0x1fec06(0x2cd)](),_0x3488e7=_0x22c088/_0x491730,_0x2a2df8=this['getTimeOverlayForHour'](_0xb68570),_0x5e1ae7=this[_0x1fec06(0x31e)](_0x29545c),_0xb298b7=ColorManager[_0x1fec06(0x198)](_0x2a2df8),_0xe9ce1c=ColorManager[_0x1fec06(0x198)](_0x5e1ae7),_0x552f3b=[Math['round'](_0xb298b7[0x0]+(_0xe9ce1c[0x0]-_0xb298b7[0x0])*_0x3488e7)[_0x1fec06(0x26c)](0x0,0xff),Math[_0x1fec06(0x188)](_0xb298b7[0x1]+(_0xe9ce1c[0x1]-_0xb298b7[0x1])*_0x3488e7)['clamp'](0x0,0xff),Math[_0x1fec06(0x188)](_0xb298b7[0x2]+(_0xe9ce1c[0x2]-_0xb298b7[0x2])*_0x3488e7)[_0x1fec06(0x26c)](0x0,0xff)];this[_0x1fec06(0x142)]=ColorManager[_0x1fec06(0x164)](_0x552f3b);},VisuMZ[_0x30e6d8(0x2a3)][_0x30e6d8(0x335)]=Game_Action[_0x30e6d8(0x315)][_0x30e6d8(0x24b)],Game_Action[_0x30e6d8(0x315)][_0x30e6d8(0x24b)]=function(_0x377560,_0x5ad335){const _0x32aca4=_0x30e6d8;_0x377560=VisuMZ['DateTimeSystem'][_0x32aca4(0x335)]['call'](this,_0x377560,_0x5ad335);if(!this[_0x32aca4(0xfa)]())return _0x377560;if(Imported[_0x32aca4(0x139)]){const _0x4046c1=VisuMZ[_0x32aca4(0x2a3)][_0x32aca4(0x1c8)](this['item']());_0x377560*=_0x4046c1;}return _0x377560;},VisuMZ[_0x30e6d8(0x2a3)]['CalcSkillDmgRate']=function(_0x14a275){const _0x211320=_0x30e6d8;if($gameMap&&$gameMap[_0x211320(0x152)]())return 0x1;if(BattleManager[_0x211320(0x13d)]())return!![];const _0x522cd1=VisuMZ[_0x211320(0x2a3)][_0x211320(0x151)],_0x35e54b=_0x14a275['note']||'';let _0x5ef0ba=0x1;const _0x298228=_0x35e54b[_0x211320(0x12a)](_0x522cd1[_0x211320(0x1e3)]);if(_0x298228)for(const _0x19a74a of _0x298228){_0x19a74a[_0x211320(0x12a)](_0x522cd1[_0x211320(0x1e3)]);const _0x5b861f=String(RegExp['$1']),_0xe01e4e=Number(RegExp['$2'])*0.01;VisuMZ[_0x211320(0x2a3)][_0x211320(0x127)](_0x5b861f)&&(_0x5ef0ba*=_0xe01e4e);}return _0x5ef0ba;},VisuMZ[_0x30e6d8(0x2a3)][_0x30e6d8(0x1c5)]=Game_BattlerBase[_0x30e6d8(0x315)][_0x30e6d8(0x1ec)],Game_BattlerBase[_0x30e6d8(0x315)][_0x30e6d8(0x1ec)]=function(_0x34c9ff){const _0x3f507e=_0x30e6d8;let _0x2d49cb=VisuMZ[_0x3f507e(0x2a3)][_0x3f507e(0x1c5)][_0x3f507e(0x251)](this,_0x34c9ff);if(!_0x2d49cb)return![];if(Imported[_0x3f507e(0x139)]){if(!VisuMZ['DateTimeSystem'][_0x3f507e(0x1d4)](_0x34c9ff))return![];}return _0x2d49cb;},VisuMZ[_0x30e6d8(0x2a3)][_0x30e6d8(0x1d4)]=function(_0x5d33bc){const _0xb364c=_0x30e6d8;if($gameMap&&$gameMap['isNotUsingTime']())return!![];if(BattleManager[_0xb364c(0x13d)]())return!![];const _0x5d5cc=VisuMZ[_0xb364c(0x2a3)][_0xb364c(0x151)],_0x521785=_0x5d33bc[_0xb364c(0x31f)]||'',_0xf37b7a=_0x521785[_0xb364c(0x12a)](_0x5d5cc[_0xb364c(0xd5)]);if(_0xf37b7a)for(const _0x5f34ed of _0xf37b7a){_0x5f34ed[_0xb364c(0x12a)](_0x5d5cc['skillRequireCond']);const _0x5c2f8e=String(RegExp['$1']),_0x54aeb3=String(RegExp['$2']);if(!VisuMZ[_0xb364c(0x2a3)][_0xb364c(0x18f)](_0x5c2f8e,_0x54aeb3))return![];}return!![];},VisuMZ[_0x30e6d8(0x2a3)][_0x30e6d8(0x11b)]=Game_BattlerBase['prototype']['adjustSkillCost'],Game_BattlerBase[_0x30e6d8(0x315)][_0x30e6d8(0x1e5)]=function(_0x396817,_0xc482fc,_0x24d3fc){const _0x25d144=_0x30e6d8;_0xc482fc=VisuMZ[_0x25d144(0x2a3)][_0x25d144(0x11b)]['call'](this,_0x396817,_0xc482fc,_0x24d3fc);if(_0xc482fc<=0x0)return _0xc482fc;if(_0x396817&&_0xc482fc&&_0x24d3fc&&typeof _0xc482fc==='number'){const _0x2f8dae=VisuMZ[_0x25d144(0x2a3)]['CalcSkillCostChanges'](_0x396817,_0x24d3fc);_0xc482fc=Math[_0x25d144(0x32d)](_0x2f8dae*_0xc482fc);}return _0xc482fc;},VisuMZ['DateTimeSystem'][_0x30e6d8(0x160)]=function(_0xc4a767,_0x3f088d){const _0x29e613=_0x30e6d8;if($gameMap&&$gameMap[_0x29e613(0x152)]())return 0x1;if(BattleManager[_0x29e613(0x13d)]())return 0x1;const _0x367b95=VisuMZ[_0x29e613(0x2a3)][_0x29e613(0x151)],_0x46be57=_0xc4a767[_0x29e613(0x31f)]||'';let _0x460db2=0x1;const _0x25cb31=_0x46be57[_0x29e613(0x12a)](_0x367b95[_0x29e613(0x291)]);if(_0x25cb31)for(const _0x2a9a67 of _0x25cb31){_0x2a9a67[_0x29e613(0x12a)](_0x367b95[_0x29e613(0x291)]);const _0x2013e9=String(RegExp['$1'])[_0x29e613(0x2d1)]()[_0x29e613(0x2a5)](),_0x1b07c2=String(RegExp['$2']),_0xda625a=Number(RegExp['$3'])*0.01;if(_0x2013e9!==_0x3f088d[_0x29e613(0x224)][_0x29e613(0x2d1)]()[_0x29e613(0x2a5)]())continue;VisuMZ[_0x29e613(0x2a3)][_0x29e613(0x127)](_0x1b07c2)&&(_0x460db2*=_0xda625a);}return _0x460db2;},VisuMZ[_0x30e6d8(0x2a3)]['Game_BattlerBase_prepareResetStateCounts']=Game_BattlerBase[_0x30e6d8(0x315)]['prepareResetStateCounts'],Game_BattlerBase[_0x30e6d8(0x315)][_0x30e6d8(0x241)]=function(_0x2f70bf){const _0x5a35d1=_0x30e6d8;VisuMZ['DateTimeSystem'][_0x5a35d1(0x306)][_0x5a35d1(0x251)](this,_0x2f70bf);let _0x24a081=this[_0x5a35d1(0x12c)][_0x2f70bf];if(_0x2f70bf>0x0){const _0x4736f0=VisuMZ['DateTimeSystem'][_0x5a35d1(0x2e6)](_0x2f70bf);_0x24a081=Math[_0x5a35d1(0x32d)](_0x24a081+_0x4736f0);}this[_0x5a35d1(0x12c)][_0x2f70bf]=Math[_0x5a35d1(0x17e)](_0x24a081,0x0);},VisuMZ[_0x30e6d8(0x2a3)]['CalcStateTurnAdjust']=function(_0x583f57){const _0x3f768d=_0x30e6d8;if($gameMap&&$gameMap[_0x3f768d(0x152)]())return 0x0;if(BattleManager[_0x3f768d(0x13d)]())return 0x0;const _0x424616=VisuMZ[_0x3f768d(0x2a3)]['RegExp'],_0x1c03cf=$dataStates[_0x583f57];if(!_0x1c03cf)return 0x0;const _0x5ebf64=_0x1c03cf[_0x3f768d(0x31f)]||'';let _0x383c74=0x0;const _0x447114=_0x5ebf64[_0x3f768d(0x12a)](_0x424616['stateTurnsCond']);if(_0x447114)for(const _0xd9b47c of _0x447114){_0xd9b47c[_0x3f768d(0x12a)](_0x424616[_0x3f768d(0xfb)]);const _0x22a7f2=String(RegExp['$1']),_0xabeab6=Number(RegExp['$2']);VisuMZ[_0x3f768d(0x2a3)][_0x3f768d(0x127)](_0x22a7f2)&&(_0x383c74+=_0xabeab6);}return _0x383c74;},Game_Map['DATE_TIME_SYSTEM']={'defaultType':VisuMZ[_0x30e6d8(0x2a3)]['Settings'][_0x30e6d8(0x212)]??_0x30e6d8(0x1de),'defaultTone':VisuMZ['DateTimeSystem'][_0x30e6d8(0x336)]['DefaultTimeTone']??!![],'defaultShowHud':VisuMZ['DateTimeSystem']['Settings'][_0x30e6d8(0x1e7)][_0x30e6d8(0x1df)]??!![]},VisuMZ[_0x30e6d8(0x2a3)][_0x30e6d8(0x146)]=Game_Map[_0x30e6d8(0x315)]['setup'],Game_Map[_0x30e6d8(0x315)]['setup']=function(_0x2d813f){const _0x1c187c=_0x30e6d8;VisuMZ[_0x1c187c(0x2a3)]['Game_Map_setup'][_0x1c187c(0x251)](this,_0x2d813f),this[_0x1c187c(0x230)]();},Game_Map[_0x30e6d8(0x315)][_0x30e6d8(0x230)]=function(){const _0x2d70a5=_0x30e6d8,_0xe88774=Game_Map[_0x2d70a5(0x2e8)];this[_0x2d70a5(0x16e)]=_0xe88774[_0x2d70a5(0x297)],this[_0x2d70a5(0xcc)]=_0xe88774[_0x2d70a5(0x2fd)],this[_0x2d70a5(0x19f)]=_0xe88774[_0x2d70a5(0x2c5)],this['_pauseGameTime']=![];const _0x217e66=$dataMap?$dataMap[_0x2d70a5(0x31f)]||'':'',_0x1b264c=VisuMZ['DateTimeSystem'][_0x2d70a5(0x151)];if(_0x217e66[_0x2d70a5(0x12a)](_0x1b264c['Timeless']))this['_dateTimeType']=_0x2d70a5(0x2a2);else{if(_0x217e66[_0x2d70a5(0x12a)](_0x1b264c[_0x2d70a5(0x2d4)]))this[_0x2d70a5(0x16e)]=_0x2d70a5(0x2ce);else _0x217e66[_0x2d70a5(0x12a)](_0x1b264c[_0x2d70a5(0x196)])&&(this['_dateTimeType']=_0x2d70a5(0x1de));}if(_0x217e66[_0x2d70a5(0x12a)](_0x1b264c[_0x2d70a5(0x311)]))this[_0x2d70a5(0xcc)]=!![];else _0x217e66[_0x2d70a5(0x12a)](_0x1b264c[_0x2d70a5(0x293)])&&(this[_0x2d70a5(0xcc)]=![]);_0x217e66[_0x2d70a5(0x12a)](_0x1b264c['HideHud'])&&(this[_0x2d70a5(0x19f)]=![]);_0x217e66[_0x2d70a5(0x12a)](_0x1b264c[_0x2d70a5(0x25e)])&&(this[_0x2d70a5(0x10c)]=!![]);if(this[_0x2d70a5(0xe4)]())TimeManager[_0x2d70a5(0x27f)]();else this[_0x2d70a5(0x330)]()&&TimeManager[_0x2d70a5(0x2a8)]();Imported[_0x2d70a5(0x28a)]&&(this[_0x2d70a5(0x239)](),this[_0x2d70a5(0x115)]());if(Imported[_0x2d70a5(0xfd)]){if(_0x217e66[_0x2d70a5(0x12a)](_0x1b264c[_0x2d70a5(0x1e2)])){}else this[_0x2d70a5(0x292)]=0x0,this[_0x2d70a5(0x1c9)](this[_0x2d70a5(0x180)]);}},Game_Map['prototype'][_0x30e6d8(0xf6)]=function(){const _0x3177c3=_0x30e6d8;if(this[_0x3177c3(0x16e)]===undefined)this[_0x3177c3(0x230)]();return this[_0x3177c3(0x16e)];},Game_Map[_0x30e6d8(0x315)]['isNotUsingTime']=function(){const _0x5134d2=_0x30e6d8;return this['getTimeType']()===_0x5134d2(0x2a2);},Game_Map[_0x30e6d8(0x315)][_0x30e6d8(0xe4)]=function(){const _0x4a9235=_0x30e6d8;return this[_0x4a9235(0xf6)]()===_0x4a9235(0x2ce);},Game_Map[_0x30e6d8(0x315)]['isRealTime']=function(){const _0x16fd88=_0x30e6d8;return this['getTimeType']()===_0x16fd88(0x1de);},Game_Map[_0x30e6d8(0x315)]['isUseTimeTone']=function(){const _0x5e974a=_0x30e6d8;if(Imported['VisuMZ_2_LightingEffects'])return![];if(!$gameMap[_0x5e974a(0xe4)]())return![];if(this[_0x5e974a(0xcc)]===undefined)this[_0x5e974a(0x230)]();return this[_0x5e974a(0xcc)];},Game_Map[_0x30e6d8(0x315)][_0x30e6d8(0x19c)]=function(){const _0x593e7f=_0x30e6d8;if(this['_usesTimeTone']===undefined)this[_0x593e7f(0x230)]();return this['_usesTimeTone'];},Game_Map[_0x30e6d8(0x315)][_0x30e6d8(0x325)]=function(){const _0x3bda25=_0x30e6d8;if(ConfigManager[_0x3bda25(0x23e)]===![])return![];if(!Sprite_DateTimeHUD[_0x3bda25(0x1d6)][_0x3bda25(0x11e)])return![];if(!this[_0x3bda25(0x19f)])return![];return $gameSystem[_0x3bda25(0xdd)]();},Game_Map[_0x30e6d8(0x315)]['isGameTimePaused']=function(){const _0x39ba0e=_0x30e6d8;if(this[_0x39ba0e(0x10c)])return!![];return $gameSystem[_0x39ba0e(0x253)]()['paused'];},Game_Map[_0x30e6d8(0x315)][_0x30e6d8(0x239)]=function(){const _0x47096=_0x30e6d8,_0x52c849=$dataMap?$dataMap[_0x47096(0x31f)]||'':'',_0x3df31f=VisuMZ[_0x47096(0x2a3)][_0x47096(0x151)],_0x2ed362=TimeManager[_0x47096(0x2cb)]();if(_0x2ed362===0x1&&_0x52c849[_0x47096(0x12a)](_0x3df31f[_0x47096(0x100)]))this[_0x47096(0xc8)]=String(RegExp['$1'])[_0x47096(0x2a5)]();else{if(_0x2ed362===0x2&&_0x52c849['match'](_0x3df31f[_0x47096(0x194)]))this['_battleback1Name']=String(RegExp['$1'])[_0x47096(0x2a5)]();else{if(_0x2ed362===0x3&&_0x52c849[_0x47096(0x12a)](_0x3df31f[_0x47096(0x15b)]))this[_0x47096(0xc8)]=String(RegExp['$1'])['trim']();else _0x2ed362===0x4&&_0x52c849['match'](_0x3df31f[_0x47096(0x18d)])&&(this[_0x47096(0xc8)]=String(RegExp['$1'])[_0x47096(0x2a5)]());}}if(_0x2ed362===0x1&&_0x52c849[_0x47096(0x12a)](_0x3df31f[_0x47096(0x268)]))this['_battleback2Name']=String(RegExp['$1'])[_0x47096(0x2a5)]();else{if(_0x2ed362===0x2&&_0x52c849[_0x47096(0x12a)](_0x3df31f[_0x47096(0x14c)]))this[_0x47096(0x15a)]=String(RegExp['$1'])[_0x47096(0x2a5)]();else{if(_0x2ed362===0x3&&_0x52c849[_0x47096(0x12a)](_0x3df31f[_0x47096(0x307)]))this[_0x47096(0x15a)]=String(RegExp['$1'])[_0x47096(0x2a5)]();else _0x2ed362===0x4&&_0x52c849[_0x47096(0x12a)](_0x3df31f[_0x47096(0x156)])&&(this['_battleback2Name']=String(RegExp['$1'])['trim']());}}},Game_Map[_0x30e6d8(0x315)]['setupSeasonalBattlebackRegions']=function(){const _0x2d2684=_0x30e6d8;if(!$dataMap)return;if($gameMap[_0x2d2684(0x152)]())return;const _0x58688e=$dataMap[_0x2d2684(0x31f)];if(!_0x58688e)return;const _0x5ea9e9=TimeManager[_0x2d2684(0x2cb)]();if(_0x5ea9e9===0x0)return;const _0x2e18e5=[_0x2d2684(0x2a2),_0x2d2684(0x1a5),_0x2d2684(0x329),_0x2d2684(0x1be),'winter'][_0x5ea9e9],_0x1b4f2b=VisuMZ[_0x2d2684(0x2a3)]['RegExp'],_0x3e5843=_0x1b4f2b['regionBattlebacks'][_0x2e18e5],_0x42274d=_0x58688e[_0x2d2684(0x12a)](_0x3e5843);if(_0x42274d)for(const _0x489d8f of _0x42274d){_0x489d8f[_0x2d2684(0x12a)](_0x3e5843);const _0x37edeb=Number(RegExp['$1']),_0x5d81a7=Number(RegExp['$2']),_0x84ca83=_0x5d81a7===0x1?this['_regionBattleback1']:this['_regionBattleback2'],_0x521fdb=String(RegExp['$3']);_0x84ca83[_0x37edeb]=_0x521fdb;}},Game_Map[_0x30e6d8(0x315)]['processSeasonTilesetNotetags']=function(_0xee6f23){const _0x59a67e=_0x30e6d8;if(!this['tileset']())return;if($gameMap[_0x59a67e(0x152)]())return;this[_0x59a67e(0x292)]++;if(this['_dayTimeTilesetLoops']>=0x5)return;const _0x285c6b=VisuMZ[_0x59a67e(0x2a3)][_0x59a67e(0x151)],_0x3662e1=this[_0x59a67e(0x130)]()[_0x59a67e(0x31f)],_0x484f1f=TimeManager[_0x59a67e(0x2cb)](),_0x1a2fb1=TimeManager[_0x59a67e(0x2ab)]();if(_0x484f1f===0x1&&_0x3662e1['match'](_0x285c6b['tilesetSpring']))this[_0x59a67e(0x180)]=Number(RegExp['$1']),this[_0x59a67e(0x2b7)]=!![];else{if(_0x484f1f===0x2&&_0x3662e1[_0x59a67e(0x12a)](_0x285c6b[_0x59a67e(0x11a)]))this[_0x59a67e(0x180)]=Number(RegExp['$1']),this['_needsRefresh']=!![];else{if(_0x484f1f===0x3&&_0x3662e1['match'](_0x285c6b[_0x59a67e(0x132)]))this[_0x59a67e(0x180)]=Number(RegExp['$1']),this['_needsRefresh']=!![];else{if(_0x484f1f===0x4&&_0x3662e1[_0x59a67e(0x12a)](_0x285c6b[_0x59a67e(0x1c3)]))this[_0x59a67e(0x180)]=Number(RegExp['$1']),this[_0x59a67e(0x2b7)]=!![];else{if(_0x1a2fb1===0x1&&_0x3662e1[_0x59a67e(0x12a)](_0x285c6b[_0x59a67e(0x2c1)]))this[_0x59a67e(0x180)]=Number(RegExp['$1']),this['_needsRefresh']=!![];else{if(_0x1a2fb1===0x2&&_0x3662e1[_0x59a67e(0x12a)](_0x285c6b[_0x59a67e(0x2e5)]))this[_0x59a67e(0x180)]=Number(RegExp['$1']),this['_needsRefresh']=!![];else{if(_0x1a2fb1===0x3&&_0x3662e1[_0x59a67e(0x12a)](_0x285c6b[_0x59a67e(0x162)]))this[_0x59a67e(0x180)]=Number(RegExp['$1']),this[_0x59a67e(0x2b7)]=!![];else _0x1a2fb1===0x4&&_0x3662e1['match'](_0x285c6b['tilesetNight'])&&(this[_0x59a67e(0x180)]=Number(RegExp['$1']),this[_0x59a67e(0x2b7)]=!![]);}}}}}}this[_0x59a67e(0x180)]!==_0xee6f23&&this[_0x59a67e(0x10f)](this[_0x59a67e(0x180)]);},Game_Map['prototype'][_0x30e6d8(0x10f)]=function(_0x1905d1){this['changeTileset'](_0x1905d1);},VisuMZ[_0x30e6d8(0x2a3)][_0x30e6d8(0x33b)]=Game_Player['prototype'][_0x30e6d8(0x1a8)],Game_Player[_0x30e6d8(0x315)][_0x30e6d8(0x1a8)]=function(_0x39f5cb){const _0xd5d9ab=_0x30e6d8;if(!_0x39f5cb)return![];let _0x5a160c=VisuMZ['DateTimeSystem'][_0xd5d9ab(0x33b)][_0xd5d9ab(0x251)](this,_0x39f5cb);if(!_0x5a160c)return![];if(!Imported[_0xd5d9ab(0x28a)])return _0x5a160c;let _0x2206cb=_0x39f5cb[_0xd5d9ab(0x18c)];const _0x15eadd=$dataTroops[_0x2206cb];if(!_0x15eadd)return![];const _0x3f887d=DataManager['createTroopNote'](_0x15eadd['id']);return this[_0xd5d9ab(0x334)](_0x3f887d,_0x15eadd['id']);},VisuMZ[_0x30e6d8(0x2a3)]['CheckBaseTroopID']=function(_0x178e80){const _0x37f9f6=_0x30e6d8,_0x20c1a9=VisuMZ[_0x37f9f6(0xcb)][_0x37f9f6(0x336)][_0x37f9f6(0x2d0)]['BaseTroopIDs'];if(_0x20c1a9[_0x37f9f6(0x174)](_0x178e80)){let _0x3bfd39='';_0x3bfd39+='Error\x20with\x20Troop\x20ID\x20'+_0x178e80+_0x37f9f6(0x303),_0x3bfd39+=_0x37f9f6(0x1a2),_0x3bfd39+=_0x37f9f6(0x205),_0x3bfd39+='Either\x20adjust\x20the\x20Base\x20Troop\x20IDs\x20found\x20in\x20the\x20Battle\x20Core\x20',_0x3bfd39+=_0x37f9f6(0xca),_0x3bfd39+=_0x37f9f6(0xf2),_0x3bfd39+=_0x37f9f6(0x153)+_0x178e80+'!',alert(_0x3bfd39),SceneManager[_0x37f9f6(0x32b)]();}},Game_Player['prototype'][_0x30e6d8(0x334)]=function(_0x36e084,_0x11a976){const _0x315460=_0x30e6d8;if($gameMap&&$gameMap['isNotUsingTime']())return!![];const _0x110b0c=VisuMZ['DateTimeSystem'][_0x315460(0x151)],_0x4472c1=_0x36e084[_0x315460(0x12a)](_0x110b0c[_0x315460(0x322)]);if(_0x4472c1)for(const _0x37fa74 of _0x4472c1){_0x37fa74[_0x315460(0x12a)](_0x110b0c[_0x315460(0x322)]);const _0x56c36f=String(RegExp['$1']),_0x1bf279=String(RegExp['$2']);VisuMZ[_0x315460(0x2a3)][_0x315460(0x2c7)](_0x11a976);if(!VisuMZ[_0x315460(0x2a3)]['matchRangeCondition'](_0x56c36f,_0x1bf279))return![];}return!![];},VisuMZ[_0x30e6d8(0x2a3)]['Scene_Options_maxCommands']=Scene_Options[_0x30e6d8(0x315)][_0x30e6d8(0x159)],Scene_Options['prototype'][_0x30e6d8(0x159)]=function(){const _0x36be26=_0x30e6d8;let _0x2c8c0a=VisuMZ[_0x36be26(0x2a3)]['Scene_Options_maxCommands'][_0x36be26(0x251)](this);const _0x5073c1=VisuMZ[_0x36be26(0x2a3)]['Settings'];if(_0x5073c1[_0x36be26(0x2ea)]['AddOption']&&_0x5073c1[_0x36be26(0x2ea)][_0x36be26(0x118)])_0x2c8c0a++;return _0x2c8c0a;},VisuMZ[_0x30e6d8(0x2a3)][_0x30e6d8(0x147)]=Scene_Base[_0x30e6d8(0x315)]['createWindowLayer'],Scene_Base['prototype'][_0x30e6d8(0x211)]=function(){const _0x4e9e0b=_0x30e6d8;SceneManager[_0x4e9e0b(0x289)]()&&this['createDateTimeHudSprite'](),VisuMZ[_0x4e9e0b(0x2a3)][_0x4e9e0b(0x147)]['call'](this);},Scene_Map[_0x30e6d8(0x315)][_0x30e6d8(0x22c)]=function(){const _0x3cd1b0=_0x30e6d8;this[_0x3cd1b0(0x1f1)]=new Sprite_DateTimeHUD(),this[_0x3cd1b0(0xd6)](this[_0x3cd1b0(0x1f1)]);};function Sprite_DateTimeHUD(){const _0x182105=_0x30e6d8;this[_0x182105(0x141)](...arguments);}Sprite_DateTimeHUD['prototype']=Object[_0x30e6d8(0x1b0)](Sprite[_0x30e6d8(0x315)]),Sprite_DateTimeHUD['prototype'][_0x30e6d8(0x1f9)]=Sprite_DateTimeHUD,Sprite_DateTimeHUD[_0x30e6d8(0x1d6)]={'enabled':VisuMZ[_0x30e6d8(0x2a3)][_0x30e6d8(0x336)][_0x30e6d8(0x1e7)][_0x30e6d8(0xe3)]??!![],'container':{'position':{'x':VisuMZ[_0x30e6d8(0x2a3)][_0x30e6d8(0x336)][_0x30e6d8(0x1e7)][_0x30e6d8(0x17d)]??0x0,'y':VisuMZ[_0x30e6d8(0x2a3)][_0x30e6d8(0x336)][_0x30e6d8(0x1e7)][_0x30e6d8(0x32c)]??0x0},'opacitySpeed':VisuMZ[_0x30e6d8(0x2a3)]['Settings'][_0x30e6d8(0x1e7)][_0x30e6d8(0x203)]??0x10},'sprites':{'season':{'enable':VisuMZ[_0x30e6d8(0x2a3)]['Settings'][_0x30e6d8(0x1e7)][_0x30e6d8(0x1f7)]??!![],'anchor':{'x':VisuMZ[_0x30e6d8(0x2a3)]['Settings'][_0x30e6d8(0x1e7)][_0x30e6d8(0x2e3)]??0.5,'y':VisuMZ['DateTimeSystem'][_0x30e6d8(0x336)]['HudSprite'][_0x30e6d8(0x18a)]??0.5},'offset':{'x':VisuMZ['DateTimeSystem'][_0x30e6d8(0x336)]['HudSprite'][_0x30e6d8(0x16c)]??0x30,'y':VisuMZ['DateTimeSystem'][_0x30e6d8(0x336)][_0x30e6d8(0x1e7)][_0x30e6d8(0x1d0)]??0x30},'scale':{'x':VisuMZ[_0x30e6d8(0x2a3)][_0x30e6d8(0x336)][_0x30e6d8(0x1e7)][_0x30e6d8(0x2a1)]??0x3,'y':VisuMZ[_0x30e6d8(0x2a3)][_0x30e6d8(0x336)][_0x30e6d8(0x1e7)][_0x30e6d8(0x2f8)]??0x3},'opacity':VisuMZ['DateTimeSystem']['Settings'][_0x30e6d8(0x1e7)]['SeasonOpacity']??0x80,'icons':{'spring':VisuMZ[_0x30e6d8(0x2a3)][_0x30e6d8(0x336)][_0x30e6d8(0x1e7)][_0x30e6d8(0x184)]??0x45,'summer':VisuMZ[_0x30e6d8(0x2a3)][_0x30e6d8(0x336)][_0x30e6d8(0x1e7)][_0x30e6d8(0x2ae)]??0x46,'autumn':VisuMZ[_0x30e6d8(0x2a3)][_0x30e6d8(0x336)][_0x30e6d8(0x1e7)]['SeasonIconAutumn']??0x44,'winter':VisuMZ[_0x30e6d8(0x2a3)]['Settings']['HudSprite']['SeasonIconWinter']??0x41},'images':{'spring':VisuMZ[_0x30e6d8(0x2a3)][_0x30e6d8(0x336)][_0x30e6d8(0x1e7)][_0x30e6d8(0x12b)]??'','summer':VisuMZ[_0x30e6d8(0x2a3)][_0x30e6d8(0x336)][_0x30e6d8(0x1e7)]['SeasonImageSummer']??'','autumn':VisuMZ['DateTimeSystem'][_0x30e6d8(0x336)][_0x30e6d8(0x1e7)][_0x30e6d8(0x2ac)]??'','winter':VisuMZ[_0x30e6d8(0x2a3)][_0x30e6d8(0x336)]['HudSprite']['SeasonImageWinter']??''}},'daycycle':{'enable':VisuMZ[_0x30e6d8(0x2a3)][_0x30e6d8(0x336)][_0x30e6d8(0x1e7)]['DayCycleEnable']??!![],'anchor':{'x':VisuMZ['DateTimeSystem'][_0x30e6d8(0x336)]['HudSprite'][_0x30e6d8(0x1e9)]??0.5,'y':VisuMZ['DateTimeSystem'][_0x30e6d8(0x336)][_0x30e6d8(0x1e7)]['DayCycleAnchorY']??0.5},'offset':{'x':VisuMZ[_0x30e6d8(0x2a3)][_0x30e6d8(0x336)][_0x30e6d8(0x1e7)][_0x30e6d8(0x10a)]??0x90,'y':VisuMZ[_0x30e6d8(0x2a3)][_0x30e6d8(0x336)][_0x30e6d8(0x1e7)][_0x30e6d8(0x134)]??0x30},'scale':{'x':VisuMZ[_0x30e6d8(0x2a3)][_0x30e6d8(0x336)]['HudSprite'][_0x30e6d8(0x249)]??0x3,'y':VisuMZ[_0x30e6d8(0x2a3)][_0x30e6d8(0x336)][_0x30e6d8(0x1e7)][_0x30e6d8(0x204)]??0x3},'opacity':VisuMZ[_0x30e6d8(0x2a3)]['Settings'][_0x30e6d8(0x1e7)]['DayCycleOpacity']??0x80,'icons':{'dawn':VisuMZ[_0x30e6d8(0x2a3)][_0x30e6d8(0x336)][_0x30e6d8(0x1e7)][_0x30e6d8(0x262)]??0x49,'day':VisuMZ[_0x30e6d8(0x2a3)][_0x30e6d8(0x336)][_0x30e6d8(0x1e7)][_0x30e6d8(0x178)]??0x57,'dusk':VisuMZ[_0x30e6d8(0x2a3)][_0x30e6d8(0x336)][_0x30e6d8(0x1e7)][_0x30e6d8(0x216)]??0x4a,'night':VisuMZ['DateTimeSystem']['Settings']['HudSprite'][_0x30e6d8(0x19b)]??0x58},'images':{'dawn':VisuMZ[_0x30e6d8(0x2a3)][_0x30e6d8(0x336)][_0x30e6d8(0x1e7)]['DayCycleImageDawn']??'','day':VisuMZ[_0x30e6d8(0x2a3)][_0x30e6d8(0x336)][_0x30e6d8(0x1e7)][_0x30e6d8(0x339)]??'','dusk':VisuMZ[_0x30e6d8(0x2a3)][_0x30e6d8(0x336)][_0x30e6d8(0x1e7)]['DayCycleImageDusk']??'','night':VisuMZ[_0x30e6d8(0x2a3)][_0x30e6d8(0x336)][_0x30e6d8(0x1e7)][_0x30e6d8(0x318)]??''}},'weektype':{'enable':VisuMZ[_0x30e6d8(0x2a3)][_0x30e6d8(0x336)][_0x30e6d8(0x1e7)][_0x30e6d8(0x197)]??!![],'anchor':{'x':VisuMZ[_0x30e6d8(0x2a3)][_0x30e6d8(0x336)][_0x30e6d8(0x1e7)][_0x30e6d8(0x2da)]??0.5,'y':VisuMZ[_0x30e6d8(0x2a3)][_0x30e6d8(0x336)][_0x30e6d8(0x1e7)][_0x30e6d8(0x14b)]??0.5},'offset':{'x':VisuMZ['DateTimeSystem'][_0x30e6d8(0x336)][_0x30e6d8(0x1e7)][_0x30e6d8(0x24d)]??0xf0,'y':VisuMZ[_0x30e6d8(0x2a3)][_0x30e6d8(0x336)][_0x30e6d8(0x1e7)][_0x30e6d8(0x111)]??0x30},'scale':{'x':VisuMZ[_0x30e6d8(0x2a3)][_0x30e6d8(0x336)][_0x30e6d8(0x1e7)][_0x30e6d8(0x30b)]??0x3,'y':VisuMZ[_0x30e6d8(0x2a3)][_0x30e6d8(0x336)][_0x30e6d8(0x1e7)]['WeekTypeScaleY']??0x3},'opacity':VisuMZ[_0x30e6d8(0x2a3)][_0x30e6d8(0x336)][_0x30e6d8(0x1e7)][_0x30e6d8(0x158)]??0x80,'icons':{'weekday':VisuMZ['DateTimeSystem'][_0x30e6d8(0x336)][_0x30e6d8(0x1e7)][_0x30e6d8(0xf8)]??0x4b,'weekend':VisuMZ[_0x30e6d8(0x2a3)][_0x30e6d8(0x336)][_0x30e6d8(0x1e7)][_0x30e6d8(0x143)]??0x54},'images':{'weekday':VisuMZ[_0x30e6d8(0x2a3)][_0x30e6d8(0x336)][_0x30e6d8(0x1e7)][_0x30e6d8(0x18e)]??'','weekend':VisuMZ[_0x30e6d8(0x2a3)][_0x30e6d8(0x336)][_0x30e6d8(0x1e7)]['WeekTypeImageWeekend']??''}},'year':{'enable':VisuMZ[_0x30e6d8(0x2a3)]['Settings'][_0x30e6d8(0x1e7)][_0x30e6d8(0x2e9)]??!![],'angle':VisuMZ[_0x30e6d8(0x2a3)][_0x30e6d8(0x336)]['HudSprite']['YearAngle']??0xf,'size':{'width':VisuMZ[_0x30e6d8(0x2a3)][_0x30e6d8(0x336)][_0x30e6d8(0x1e7)][_0x30e6d8(0xf7)]??0xc8,'height':VisuMZ[_0x30e6d8(0x2a3)][_0x30e6d8(0x336)]['HudSprite'][_0x30e6d8(0x177)]??0x50},'anchor':{'x':VisuMZ[_0x30e6d8(0x2a3)][_0x30e6d8(0x336)][_0x30e6d8(0x1e7)][_0x30e6d8(0x200)]??0.5,'y':VisuMZ[_0x30e6d8(0x2a3)][_0x30e6d8(0x336)][_0x30e6d8(0x1e7)]['YearAnchorY']??0.5},'offset':{'x':VisuMZ['DateTimeSystem'][_0x30e6d8(0x336)][_0x30e6d8(0x1e7)][_0x30e6d8(0x1cf)]??0x30,'y':VisuMZ['DateTimeSystem'][_0x30e6d8(0x336)][_0x30e6d8(0x1e7)]['YearOffsetY']??0x1e}},'month':{'enable':VisuMZ[_0x30e6d8(0x2a3)][_0x30e6d8(0x336)][_0x30e6d8(0x1e7)][_0x30e6d8(0x2f9)]??!![],'angle':VisuMZ['DateTimeSystem'][_0x30e6d8(0x336)]['HudSprite']['MonthAngle']??0x0,'size':{'width':VisuMZ[_0x30e6d8(0x2a3)][_0x30e6d8(0x336)][_0x30e6d8(0x1e7)][_0x30e6d8(0x2f5)]??0xc8,'height':VisuMZ[_0x30e6d8(0x2a3)][_0x30e6d8(0x336)][_0x30e6d8(0x1e7)][_0x30e6d8(0x168)]??0x50},'anchor':{'x':VisuMZ[_0x30e6d8(0x2a3)][_0x30e6d8(0x336)]['HudSprite']['MonthAnchorX']??0.5,'y':VisuMZ[_0x30e6d8(0x2a3)][_0x30e6d8(0x336)][_0x30e6d8(0x1e7)][_0x30e6d8(0x193)]??0.5},'offset':{'x':VisuMZ['DateTimeSystem'][_0x30e6d8(0x336)][_0x30e6d8(0x1e7)][_0x30e6d8(0xdf)]??0x7d,'y':VisuMZ[_0x30e6d8(0x2a3)][_0x30e6d8(0x336)][_0x30e6d8(0x1e7)][_0x30e6d8(0x1f2)]??0x14}},'date':{'enable':VisuMZ[_0x30e6d8(0x2a3)][_0x30e6d8(0x336)]['HudSprite']['DateEnable']??!![],'angle':VisuMZ['DateTimeSystem'][_0x30e6d8(0x336)][_0x30e6d8(0x1e7)][_0x30e6d8(0x20e)]??0x0,'size':{'width':VisuMZ[_0x30e6d8(0x2a3)][_0x30e6d8(0x336)][_0x30e6d8(0x1e7)]['DateSizeWidth']??0xc8,'height':VisuMZ[_0x30e6d8(0x2a3)]['Settings'][_0x30e6d8(0x1e7)][_0x30e6d8(0xea)]??0x50},'anchor':{'x':VisuMZ[_0x30e6d8(0x2a3)]['Settings'][_0x30e6d8(0x1e7)][_0x30e6d8(0x337)]??0.5,'y':VisuMZ['DateTimeSystem'][_0x30e6d8(0x336)][_0x30e6d8(0x1e7)][_0x30e6d8(0x28c)]??0.5},'offset':{'x':VisuMZ[_0x30e6d8(0x2a3)][_0x30e6d8(0x336)]['HudSprite'][_0x30e6d8(0x1f4)]??0xaf,'y':VisuMZ[_0x30e6d8(0x2a3)]['Settings'][_0x30e6d8(0x1e7)][_0x30e6d8(0x169)]??0x14}},'weekday':{'enable':VisuMZ['DateTimeSystem'][_0x30e6d8(0x336)][_0x30e6d8(0x1e7)]['WeekdayEnable']??!![],'angle':VisuMZ[_0x30e6d8(0x2a3)]['Settings']['HudSprite'][_0x30e6d8(0x31a)]??-0xf,'size':{'width':VisuMZ['DateTimeSystem']['Settings'][_0x30e6d8(0x1e7)]['WeekdaySizeWidth']??0xc8,'height':VisuMZ['DateTimeSystem']['Settings'][_0x30e6d8(0x1e7)][_0x30e6d8(0x23a)]??0x50},'anchor':{'x':VisuMZ[_0x30e6d8(0x2a3)][_0x30e6d8(0x336)][_0x30e6d8(0x1e7)]['WeekdayAnchorX']??0.5,'y':VisuMZ[_0x30e6d8(0x2a3)][_0x30e6d8(0x336)]['HudSprite']['WeekdayAnchorY']??0.5},'offset':{'x':VisuMZ[_0x30e6d8(0x2a3)][_0x30e6d8(0x336)][_0x30e6d8(0x1e7)][_0x30e6d8(0x2df)]??0xf0,'y':VisuMZ['DateTimeSystem'][_0x30e6d8(0x336)]['HudSprite'][_0x30e6d8(0x105)]??0x1e}},'time':{'enable':VisuMZ['DateTimeSystem'][_0x30e6d8(0x336)]['HudSprite'][_0x30e6d8(0x32a)]??!![],'angle':VisuMZ[_0x30e6d8(0x2a3)][_0x30e6d8(0x336)][_0x30e6d8(0x1e7)][_0x30e6d8(0x28d)]??0x0,'size':{'width':VisuMZ['DateTimeSystem'][_0x30e6d8(0x336)][_0x30e6d8(0x1e7)][_0x30e6d8(0x107)]??0xc8,'height':VisuMZ[_0x30e6d8(0x2a3)][_0x30e6d8(0x336)][_0x30e6d8(0x1e7)][_0x30e6d8(0x28f)]??0x50},'anchor':{'x':VisuMZ[_0x30e6d8(0x2a3)][_0x30e6d8(0x336)][_0x30e6d8(0x1e7)][_0x30e6d8(0x138)]??0.5,'y':VisuMZ[_0x30e6d8(0x2a3)][_0x30e6d8(0x336)][_0x30e6d8(0x1e7)][_0x30e6d8(0x2a0)]??0.5},'offset':{'x':VisuMZ[_0x30e6d8(0x2a3)][_0x30e6d8(0x336)][_0x30e6d8(0x1e7)][_0x30e6d8(0x301)]??0x90,'y':VisuMZ[_0x30e6d8(0x2a3)]['Settings'][_0x30e6d8(0x1e7)][_0x30e6d8(0x246)]??0x3c}}}},Sprite_DateTimeHUD[_0x30e6d8(0x315)][_0x30e6d8(0x141)]=function(){const _0x313a1e=_0x30e6d8;Sprite[_0x313a1e(0x315)]['initialize'][_0x313a1e(0x251)](this),this['initMembers'](),this['createDateSprites'](),this[_0x313a1e(0x264)]();},Sprite_DateTimeHUD['prototype'][_0x30e6d8(0xde)]=function(){const _0x3a7ebd=_0x30e6d8,_0x1fe3d2=Sprite_DateTimeHUD[_0x3a7ebd(0x1d6)]['container'];this['x']=_0x1fe3d2['position']['x'],this['y']=_0x1fe3d2[_0x3a7ebd(0x20a)]['y'],!this['getVisibility']()&&(this[_0x3a7ebd(0x121)]=0x0);},Sprite_DateTimeHUD['prototype'][_0x30e6d8(0x172)]=function(){const _0xe6a996=_0x30e6d8;this[_0xe6a996(0x259)](_0xe6a996(0x1b9)),this[_0xe6a996(0x259)](_0xe6a996(0x30e)),this[_0xe6a996(0x259)]('weektype'),this[_0xe6a996(0x259)](_0xe6a996(0x26e)),this[_0xe6a996(0x259)](_0xe6a996(0x1b5)),this[_0xe6a996(0x259)](_0xe6a996(0x1cc)),this['createSubSprite'](_0xe6a996(0x1bd)),this[_0xe6a996(0x259)](_0xe6a996(0x27a));},Sprite_DateTimeHUD[_0x30e6d8(0x315)]['createSubSprite']=function(_0x5cff93){const _0x1588c3=_0x30e6d8,_0x5a81a1=Sprite_DateTimeHUD[_0x1588c3(0x1d6)][_0x1588c3(0x120)][_0x5cff93];if(!_0x5a81a1)return;if(!_0x5a81a1[_0x1588c3(0x2c3)])return;const _0x2f07db=new Sprite();this['addChild'](_0x2f07db),_0x2f07db[_0x1588c3(0x1b8)]=new Bitmap(_0x5a81a1[_0x1588c3(0x2d3)]?_0x5a81a1[_0x1588c3(0x2d3)][_0x1588c3(0xdb)]||0x64:0x1,_0x5a81a1[_0x1588c3(0x2d3)]?_0x5a81a1[_0x1588c3(0x2d3)][_0x1588c3(0x220)]||0x64:0x1),_0x2f07db[_0x1588c3(0x131)]['x']=_0x5a81a1[_0x1588c3(0x131)]?_0x5a81a1['anchor']['x']||0x0:0x0,_0x2f07db[_0x1588c3(0x131)]['y']=_0x5a81a1[_0x1588c3(0x131)]?_0x5a81a1['anchor']['y']||0x0:0x0,_0x2f07db[_0x1588c3(0x2c4)]['x']=_0x5a81a1[_0x1588c3(0x2c4)]?_0x5a81a1[_0x1588c3(0x2c4)]['x']||0x1:0x1,_0x2f07db[_0x1588c3(0x2c4)]['y']=_0x5a81a1[_0x1588c3(0x2c4)]?_0x5a81a1['scale']['y']||0x1:0x1,_0x2f07db[_0x1588c3(0x121)]=_0x5a81a1[_0x1588c3(0x121)]??0xff,_0x2f07db['x']=_0x5a81a1[_0x1588c3(0xf1)]?_0x5a81a1[_0x1588c3(0xf1)]['x']||0x0:0x0,_0x2f07db['y']=_0x5a81a1[_0x1588c3(0xf1)]?_0x5a81a1[_0x1588c3(0xf1)]['y']||0x0:0x0,_0x2f07db['angle']=-(_0x5a81a1[_0x1588c3(0x28e)]||0x0);const _0x3ea8b4=_0x1588c3(0x179)[_0x1588c3(0x123)](_0x5cff93);this[_0x3ea8b4]=_0x2f07db;},Sprite_DateTimeHUD[_0x30e6d8(0x315)]['update']=function(){const _0x1be3ec=_0x30e6d8;Sprite[_0x1be3ec(0x315)][_0x1be3ec(0x279)][_0x1be3ec(0x251)](this),this[_0x1be3ec(0x264)](),this[_0x1be3ec(0x1b6)]();},Sprite_DateTimeHUD[_0x30e6d8(0x315)][_0x30e6d8(0x264)]=function(){const _0xbc5156=_0x30e6d8;this[_0xbc5156(0x267)](),this[_0xbc5156(0x1d8)](),this[_0xbc5156(0x2cf)](),this['updateYearSpriteBitmap'](),this[_0xbc5156(0x14d)](),this[_0xbc5156(0x1d9)](),this['updateWeekdaySpriteBitmap'](),this[_0xbc5156(0x31b)]();},VisuMZ[_0x30e6d8(0x2a3)][_0x30e6d8(0x183)]=function(_0x36b758,_0x3d52d3,_0x35345c){const _0x318bc9=_0x30e6d8,_0x3f0e0e=Sprite_DateTimeHUD[_0x318bc9(0x1d6)][_0x318bc9(0x120)][_0x3d52d3];if(!_0x3f0e0e)return;if(_0x3f0e0e[_0x318bc9(0x2fe)][_0x35345c]!==''){const _0x58a954=_0x3f0e0e[_0x318bc9(0x2fe)][_0x35345c],_0x505dc4=ImageManager[_0x318bc9(0x231)](_0x58a954);_0x505dc4[_0x318bc9(0x275)](VisuMZ[_0x318bc9(0x2a3)]['UpdateSpritePicture'][_0x318bc9(0x13c)](this,_0x36b758,_0x505dc4));}else{const _0x38f05e=_0x3f0e0e['icons'][_0x35345c],_0x330cae=ImageManager[_0x318bc9(0x236)]('IconSet');_0x330cae[_0x318bc9(0x275)](VisuMZ[_0x318bc9(0x2a3)][_0x318bc9(0x1c1)][_0x318bc9(0x13c)](this,_0x36b758,_0x38f05e,_0x3f0e0e));}},VisuMZ[_0x30e6d8(0x2a3)]['UpdateSpritePicture']=function(_0xfff18d,_0x42705c){const _0x5adc13=_0x30e6d8;_0xfff18d[_0x5adc13(0x1b8)]=_0x42705c,_0xfff18d[_0x5adc13(0x2c4)]['x']=0x1,_0xfff18d[_0x5adc13(0x2c4)]['y']=0x1;},VisuMZ['DateTimeSystem'][_0x30e6d8(0x1c1)]=function(_0x5519b8,_0x4729ff,_0x345a2d){const _0x2a20e4=_0x30e6d8;_0x5519b8['bitmap']=new Bitmap(ImageManager[_0x2a20e4(0x201)],ImageManager[_0x2a20e4(0xf3)]);const _0xb0625a=ImageManager[_0x2a20e4(0x236)]('IconSet'),_0x24cb08=_0x5519b8[_0x2a20e4(0x1b8)],_0x89f011=ImageManager[_0x2a20e4(0x201)],_0xed2423=ImageManager['iconHeight'],_0x3c057a=_0x4729ff%0x10*_0x89f011,_0x19eba2=Math[_0x2a20e4(0x24f)](_0x4729ff/0x10)*_0xed2423;_0x24cb08[_0x2a20e4(0xe6)][_0x2a20e4(0x102)]=![],_0x24cb08[_0x2a20e4(0x2c8)](_0xb0625a,_0x3c057a,_0x19eba2,_0x89f011,_0xed2423,0x0,0x0,_0x89f011,_0xed2423),_0x24cb08[_0x2a20e4(0xe6)][_0x2a20e4(0x102)]=!![],_0x5519b8[_0x2a20e4(0x2c4)]['x']=_0x345a2d[_0x2a20e4(0x2c4)]?_0x345a2d[_0x2a20e4(0x2c4)]['x']:0x1,_0x5519b8[_0x2a20e4(0x2c4)]['y']=_0x345a2d[_0x2a20e4(0x2c4)]?_0x345a2d[_0x2a20e4(0x2c4)]['y']:0x1,_0x24cb08[_0x2a20e4(0x320)]=![];},Sprite_DateTimeHUD['prototype'][_0x30e6d8(0x15f)]=function(){const _0x9ce6fa=_0x30e6d8;this[_0x9ce6fa(0x270)]=undefined,this['_cache_daycycle']=undefined,this[_0x9ce6fa(0xe5)]=undefined,this[_0x9ce6fa(0x278)]=undefined,this[_0x9ce6fa(0x12f)]=undefined,this['_cache_date']=undefined,this['_cache_weekday']=undefined,this['_cache_hour']=undefined,this[_0x9ce6fa(0xc9)]=undefined,TimeManager[_0x9ce6fa(0x27f)](),this['updateSprites']();},Sprite_DateTimeHUD[_0x30e6d8(0x315)][_0x30e6d8(0x267)]=function(){const _0x46212c=_0x30e6d8;if(!this[_0x46212c(0x2af)])return;if(!this[_0x46212c(0x2af)][_0x46212c(0x1b8)])return;if(this[_0x46212c(0x270)]===TimeManager[_0x46212c(0x2cb)]())return;this[_0x46212c(0x270)]=TimeManager[_0x46212c(0x2cb)]();let _0x31c292=['',_0x46212c(0x1a5),'summer',_0x46212c(0x1be),'winter'][this[_0x46212c(0x270)]];VisuMZ[_0x46212c(0x2a3)]['UpdateSpriteImage'][_0x46212c(0x251)](this,this[_0x46212c(0x2af)],'season',_0x31c292);},Sprite_DateTimeHUD[_0x30e6d8(0x315)][_0x30e6d8(0x1d8)]=function(){const _0x3f2fe2=_0x30e6d8;if(!this['_daycycleSprite'])return;if(!this['_daycycleSprite'][_0x3f2fe2(0x1b8)])return;if(this['_cache_daycycle']===TimeManager[_0x3f2fe2(0x2ab)]())return;this['_cache_daycycle']=TimeManager[_0x3f2fe2(0x2ab)]();let _0xf769a3=['',_0x3f2fe2(0x313),_0x3f2fe2(0x284),_0x3f2fe2(0x222),'night'][this[_0x3f2fe2(0x23f)]];VisuMZ[_0x3f2fe2(0x2a3)][_0x3f2fe2(0x183)][_0x3f2fe2(0x251)](this,this[_0x3f2fe2(0x228)],_0x3f2fe2(0x30e),_0xf769a3);},Sprite_DateTimeHUD[_0x30e6d8(0x315)][_0x30e6d8(0x2cf)]=function(){const _0x31922c=_0x30e6d8;if(!this[_0x31922c(0x2a7)])return;if(!this['_weektypeSprite'][_0x31922c(0x1b8)])return;if(this[_0x31922c(0xe5)]===TimeManager['checkWeekdayType']())return;this[_0x31922c(0xe5)]=TimeManager[_0x31922c(0x338)]();let _0x1954c4=['',_0x31922c(0x1bd),_0x31922c(0x242)][this['_cache_weektype']];VisuMZ['DateTimeSystem'][_0x31922c(0x183)]['call'](this,this[_0x31922c(0x2a7)],_0x31922c(0xd9),_0x1954c4);},Sprite_DateTimeHUD['prototype'][_0x30e6d8(0x20f)]=function(){const _0x1faba2=_0x30e6d8;if(!this['_yearSprite'])return;if(!this[_0x1faba2(0x2ca)][_0x1faba2(0x1b8)])return;if(this[_0x1faba2(0x278)]===TimeManager[_0x1faba2(0xcf)]())return;this[_0x1faba2(0x278)]=TimeManager[_0x1faba2(0xcf)](),this[_0x1faba2(0x2ca)][_0x1faba2(0x1b8)][_0x1faba2(0x266)](),VisuMZ[_0x1faba2(0x2a3)]['DrawHudYear']['call'](this,this[_0x1faba2(0x2ca)][_0x1faba2(0x1b8)]);},VisuMZ[_0x30e6d8(0x2a3)][_0x30e6d8(0x2d6)]=function(_0x52554b){const _0x3a456b=_0x30e6d8;VisuMZ[_0x3a456b(0x2a3)][_0x3a456b(0x336)]['HudSprite'][_0x3a456b(0x2ef)]&&VisuMZ[_0x3a456b(0x2a3)][_0x3a456b(0x336)]['HudSprite'][_0x3a456b(0x2ef)][_0x3a456b(0x251)](this,_0x52554b);},Sprite_DateTimeHUD['prototype'][_0x30e6d8(0x14d)]=function(){const _0x1f8133=_0x30e6d8;if(!this[_0x1f8133(0x2e1)])return;if(!this[_0x1f8133(0x2e1)][_0x1f8133(0x1b8)])return;if(this[_0x1f8133(0x12f)]===TimeManager[_0x1f8133(0x2be)]())return;this[_0x1f8133(0x12f)]=TimeManager[_0x1f8133(0x2be)](),this[_0x1f8133(0x2e1)]['bitmap'][_0x1f8133(0x266)](),VisuMZ[_0x1f8133(0x2a3)][_0x1f8133(0x167)]['call'](this,this[_0x1f8133(0x2e1)][_0x1f8133(0x1b8)]);},VisuMZ[_0x30e6d8(0x2a3)][_0x30e6d8(0x167)]=function(_0x341562){const _0x252445=_0x30e6d8;VisuMZ[_0x252445(0x2a3)][_0x252445(0x336)][_0x252445(0x1e7)][_0x252445(0x2f7)]&&VisuMZ['DateTimeSystem']['Settings'][_0x252445(0x1e7)][_0x252445(0x2f7)][_0x252445(0x251)](this,_0x341562);},Sprite_DateTimeHUD['prototype'][_0x30e6d8(0x1d9)]=function(){const _0x5cfc02=_0x30e6d8;if(!this[_0x5cfc02(0x17c)])return;if(!this[_0x5cfc02(0x17c)][_0x5cfc02(0x1b8)])return;if(this[_0x5cfc02(0x269)]===TimeManager['getDate']())return;this[_0x5cfc02(0x269)]=TimeManager[_0x5cfc02(0x17b)](),this[_0x5cfc02(0x17c)][_0x5cfc02(0x1b8)][_0x5cfc02(0x266)](),VisuMZ[_0x5cfc02(0x2a3)][_0x5cfc02(0x27b)][_0x5cfc02(0x251)](this,this[_0x5cfc02(0x17c)][_0x5cfc02(0x1b8)]);},VisuMZ[_0x30e6d8(0x2a3)][_0x30e6d8(0x27b)]=function(_0x331542){const _0x1a2566=_0x30e6d8;VisuMZ['DateTimeSystem']['Settings'][_0x1a2566(0x1e7)][_0x1a2566(0x20b)]&&VisuMZ['DateTimeSystem'][_0x1a2566(0x336)][_0x1a2566(0x1e7)][_0x1a2566(0x20b)][_0x1a2566(0x251)](this,_0x331542);},Sprite_DateTimeHUD[_0x30e6d8(0x315)][_0x30e6d8(0x2f2)]=function(){const _0x5eae38=_0x30e6d8;if(!this['_weekdaySprite'])return;if(!this[_0x5eae38(0x1f8)][_0x5eae38(0x1b8)])return;if(this['_cache_weekday']===TimeManager[_0x5eae38(0x23b)]())return;this[_0x5eae38(0x21a)]=TimeManager[_0x5eae38(0x23b)](),this['_weekdaySprite']['bitmap'][_0x5eae38(0x266)](),VisuMZ['DateTimeSystem'][_0x5eae38(0x1ee)]['call'](this,this[_0x5eae38(0x1f8)]['bitmap']);},VisuMZ['DateTimeSystem']['DrawHudWeekday']=function(_0x2428b5){const _0x926faf=_0x30e6d8;VisuMZ[_0x926faf(0x2a3)]['Settings'][_0x926faf(0x1e7)][_0x926faf(0xeb)]&&VisuMZ[_0x926faf(0x2a3)][_0x926faf(0x336)][_0x926faf(0x1e7)][_0x926faf(0xeb)][_0x926faf(0x251)](this,_0x2428b5);},Sprite_DateTimeHUD[_0x30e6d8(0x315)][_0x30e6d8(0x31b)]=function(){const _0xae4d34=_0x30e6d8;if(!this[_0xae4d34(0x305)])return;if(!this[_0xae4d34(0x305)][_0xae4d34(0x1b8)])return;if(this[_0xae4d34(0x21e)]===TimeManager[_0xae4d34(0x1f0)]()&&this[_0xae4d34(0xc9)]===TimeManager[_0xae4d34(0x319)]())return;this['_cache_hour']=TimeManager[_0xae4d34(0x1f0)](),this[_0xae4d34(0xc9)]=TimeManager[_0xae4d34(0x319)](),this[_0xae4d34(0x305)][_0xae4d34(0x1b8)][_0xae4d34(0x266)](),VisuMZ[_0xae4d34(0x2a3)][_0xae4d34(0x283)]['call'](this,this[_0xae4d34(0x305)][_0xae4d34(0x1b8)]);},VisuMZ[_0x30e6d8(0x2a3)]['DrawHudTime']=function(_0x195353){const _0x55eadd=_0x30e6d8;VisuMZ[_0x55eadd(0x2a3)]['Settings'][_0x55eadd(0x1e7)][_0x55eadd(0x215)]&&VisuMZ['DateTimeSystem'][_0x55eadd(0x336)][_0x55eadd(0x1e7)][_0x55eadd(0x215)]['call'](this,_0x195353);},Sprite_DateTimeHUD[_0x30e6d8(0x315)]['updateVisibility']=function(){const _0x1c0639=_0x30e6d8,_0x61b360=this[_0x1c0639(0x296)](),_0x1cfc8f=Sprite_DateTimeHUD[_0x1c0639(0x1d6)][_0x1c0639(0x30f)][_0x1c0639(0x280)]||0x10;this[_0x1c0639(0x121)]+=_0x61b360?_0x1cfc8f:-_0x1cfc8f;},Sprite_DateTimeHUD[_0x30e6d8(0x315)][_0x30e6d8(0x296)]=function(){return $gameMap&&$gameMap['isDateTimeHudVisible']();},VisuMZ[_0x30e6d8(0x2a3)][_0x30e6d8(0x277)]=Spriteset_Base[_0x30e6d8(0x315)][_0x30e6d8(0x321)],Spriteset_Base[_0x30e6d8(0x315)][_0x30e6d8(0x321)]=function(){const _0x1d2461=_0x30e6d8;VisuMZ[_0x1d2461(0x2a3)][_0x1d2461(0x277)][_0x1d2461(0x251)](this),$gameMap&&$gameMap[_0x1d2461(0x25f)]()&&!this['_timeToneFilter']&&this[_0x1d2461(0x165)]();},VisuMZ[_0x30e6d8(0x2a3)][_0x30e6d8(0x2f1)]=Spriteset_Base[_0x30e6d8(0x315)][_0x30e6d8(0x2bf)],Spriteset_Base[_0x30e6d8(0x315)]['updateBaseFilters']=function(){const _0x16744f=_0x30e6d8;VisuMZ['DateTimeSystem'][_0x16744f(0x2f1)][_0x16744f(0x251)](this),$gameMap&&$gameMap[_0x16744f(0x25f)]()&&this['_timeToneFilter']&&this[_0x16744f(0x1c6)]();},Spriteset_Base[_0x30e6d8(0x315)]['createTimeToneFilter']=function(){const _0x41b84a=_0x30e6d8;this[_0x41b84a(0x2b1)]=new ColorFilter(),this[_0x41b84a(0x250)][_0x41b84a(0x24a)][_0x41b84a(0x1a0)](this['_timeToneFilter']);},Spriteset_Base[_0x30e6d8(0x315)][_0x30e6d8(0x1c6)]=function(){const _0x17245a=_0x30e6d8,_0x17d76e=$gameScreen[_0x17245a(0x234)]();this[_0x17245a(0x2b1)][_0x17245a(0x2db)]([_0x17d76e[0x0],_0x17d76e[0x1],_0x17d76e[0x2],_0x17d76e[0x3]]);},VisuMZ['DateTimeSystem']['Window_Base_preConvertEscapeCharacters']=Window_Base[_0x30e6d8(0x315)][_0x30e6d8(0x263)],Window_Base[_0x30e6d8(0x315)]['preConvertEscapeCharacters']=function(_0x23fad5){const _0x3f62de=_0x30e6d8;return _0x23fad5=VisuMZ[_0x3f62de(0x2a3)][_0x3f62de(0x317)][_0x3f62de(0x251)](this,_0x23fad5),_0x23fad5=this['convertDateTimeEscapeCodes'](_0x23fad5),_0x23fad5;},Window_Base[_0x30e6d8(0x315)][_0x30e6d8(0xec)]=function(_0x32d9ea){const _0x70776b=_0x30e6d8;return _0x32d9ea=this['convertDateTimeGameEscapeCodes'](_0x32d9ea),_0x32d9ea=this[_0x70776b(0x316)](_0x32d9ea),_0x32d9ea;},Window_Base[_0x30e6d8(0x315)][_0x30e6d8(0x2d2)]=function(_0xb47387){const _0x4f1dbd=_0x30e6d8;if(!_0xb47387)return _0xb47387;return _0xb47387=_0xb47387['replace'](/<GameYearP>/gi,(_0xf1e0d4,_0x389d0d)=>TextManager[_0x4f1dbd(0x276)](!![])),_0xb47387=_0xb47387[_0x4f1dbd(0x225)](/<GameYear>/gi,(_0x1db218,_0x161116)=>TextManager['gameTimeYear'](![])),_0xb47387=_0xb47387[_0x4f1dbd(0x225)](/<GameMonthA>/gi,(_0x23e58f,_0x4d9089)=>TextManager[_0x4f1dbd(0x135)](_0x4f1dbd(0x181))),_0xb47387=_0xb47387[_0x4f1dbd(0x225)](/<GameMonthN>/gi,(_0x3f3c77,_0x579e9e)=>TextManager['gameTimeMonth']('number')),_0xb47387=_0xb47387['replace'](/<GameMonthP>/gi,(_0x425c5,_0x1f8557)=>TextManager['gameTimeMonth'](_0x4f1dbd(0x137))),_0xb47387=_0xb47387['replace'](/<GameMonth>/gi,(_0x113ae0,_0x5ef6f4)=>TextManager[_0x4f1dbd(0x135)](_0x4f1dbd(0x1ef))),_0xb47387=_0xb47387[_0x4f1dbd(0x225)](/<GameSeason>/gi,(_0x272750,_0x1bbad2)=>TextManager[_0x4f1dbd(0x2ad)]()),_0xb47387=_0xb47387[_0x4f1dbd(0x225)](/<GameDateP>/gi,(_0x5f5595,_0x1cde13)=>TextManager[_0x4f1dbd(0x1d2)](!![])),_0xb47387=_0xb47387['replace'](/<GameDate>/gi,(_0x1efd56,_0x4f2537)=>TextManager[_0x4f1dbd(0x1d2)](![])),_0xb47387=_0xb47387['replace'](/<GameWeekdayA>/gi,(_0x1a7441,_0x58a509)=>TextManager['gameTimeWeekDay'](!![])),_0xb47387=_0xb47387[_0x4f1dbd(0x225)](/<GameWeekday>/gi,(_0x556505,_0x551584)=>TextManager[_0x4f1dbd(0x1d7)](![])),_0xb47387=_0xb47387[_0x4f1dbd(0x225)](/<GameWeekdayT>/gi,(_0xe73e70,_0x22962f)=>TextManager['gameWeekDayType']()),_0xb47387=_0xb47387[_0x4f1dbd(0x225)](/<GameHourP>/gi,(_0x40d32c,_0x56984a)=>TextManager[_0x4f1dbd(0x14e)]('pad')),_0xb47387=_0xb47387['replace'](/<GameHourMP>/gi,(_0x40734a,_0x49172b)=>TextManager[_0x4f1dbd(0x14e)](_0x4f1dbd(0xd3))),_0xb47387=_0xb47387['replace'](/<GameHourM>/gi,(_0x3e0bea,_0xa39729)=>TextManager[_0x4f1dbd(0x14e)](_0x4f1dbd(0x310))),_0xb47387=_0xb47387[_0x4f1dbd(0x225)](/<GameHour>/gi,(_0x497df1,_0x3ee558)=>TextManager['gameTimeHour'](_0x4f1dbd(0x25d))),_0xb47387=_0xb47387[_0x4f1dbd(0x225)](/<GameMinuteP>/gi,(_0x561be7,_0x54a3bb)=>TextManager['gameTimeMinute'](!![])),_0xb47387=_0xb47387['replace'](/<GameMinute>/gi,(_0x1e2fcf,_0x4f9bfa)=>TextManager[_0x4f1dbd(0xd2)](![])),_0xb47387=_0xb47387['replace'](/<GameSecondP>/gi,(_0x5415c1,_0x2f4210)=>TextManager[_0x4f1dbd(0x195)](!![])),_0xb47387=_0xb47387[_0x4f1dbd(0x225)](/<GameSecond>/gi,(_0x4de18b,_0x538104)=>TextManager[_0x4f1dbd(0x195)](![])),_0xb47387=_0xb47387[_0x4f1dbd(0x225)](/<GameMeridiem>/gi,(_0x221ed7,_0x60b740)=>TextManager['gameTimeMeridiem']()),_0xb47387=_0xb47387[_0x4f1dbd(0x225)](/<GameDayCycle>/gi,(_0x35d44e,_0x124c11)=>TextManager[_0x4f1dbd(0x2e0)]()),_0xb47387;},Window_Base[_0x30e6d8(0x315)][_0x30e6d8(0x316)]=function(_0x359207){const _0x388fba=_0x30e6d8;if(!_0x359207)return _0x359207;return _0x359207=_0x359207['replace'](/<RealYearP>/gi,(_0x2a1389,_0x15d894)=>TextManager[_0x388fba(0x232)](!![])),_0x359207=_0x359207['replace'](/<RealYear>/gi,(_0x507c8d,_0x4d2d2f)=>TextManager[_0x388fba(0x232)](![])),_0x359207=_0x359207[_0x388fba(0x225)](/<RealMonthA>/gi,(_0x265cfd,_0x5510f4)=>TextManager[_0x388fba(0x26d)](_0x388fba(0x181))),_0x359207=_0x359207[_0x388fba(0x225)](/<RealMonthN>/gi,(_0x4fc91f,_0x17375c)=>TextManager[_0x388fba(0x26d)](_0x388fba(0x300))),_0x359207=_0x359207[_0x388fba(0x225)](/<RealMonthP>/gi,(_0x556d11,_0x1d120c)=>TextManager[_0x388fba(0x26d)](_0x388fba(0x137))),_0x359207=_0x359207[_0x388fba(0x225)](/<RealMonth>/gi,(_0x349076,_0x219c3d)=>TextManager[_0x388fba(0x26d)]('full')),_0x359207=_0x359207['replace'](/<RealSeason>/gi,(_0xf68400,_0x28a137)=>TextManager[_0x388fba(0x171)]()),_0x359207=_0x359207[_0x388fba(0x225)](/<RealDateP>/gi,(_0x4bd16a,_0x7f5ae5)=>TextManager[_0x388fba(0xdc)](!![])),_0x359207=_0x359207[_0x388fba(0x225)](/<RealDate>/gi,(_0xf880a7,_0x455cae)=>TextManager[_0x388fba(0xdc)](![])),_0x359207=_0x359207[_0x388fba(0x225)](/<RealWeekdayA>/gi,(_0x1cc200,_0x5c45f5)=>TextManager['realTimeWeekDay'](!![])),_0x359207=_0x359207[_0x388fba(0x225)](/<RealWeekday>/gi,(_0x250003,_0x45d9be)=>TextManager[_0x388fba(0x20c)](![])),_0x359207=_0x359207[_0x388fba(0x225)](/<RealWeekdayT>/gi,(_0x2c663a,_0x4ef6da)=>TextManager[_0x388fba(0x1fe)]()),_0x359207=_0x359207['replace'](/<RealHourP>/gi,(_0x58ba19,_0x44bf04)=>TextManager['realTimeHour'](_0x388fba(0x137))),_0x359207=_0x359207['replace'](/<RealHourMP>/gi,(_0x1eba2d,_0x1decc0)=>TextManager[_0x388fba(0x27e)]('military\x20pad')),_0x359207=_0x359207[_0x388fba(0x225)](/<RealHourM>/gi,(_0x72814c,_0x213c6f)=>TextManager[_0x388fba(0x27e)](_0x388fba(0x310))),_0x359207=_0x359207[_0x388fba(0x225)](/<RealHour>/gi,(_0x17653b,_0x42a284)=>TextManager[_0x388fba(0x27e)](_0x388fba(0x25d))),_0x359207=_0x359207['replace'](/<RealMinuteP>/gi,(_0x2f96c0,_0x357e41)=>TextManager[_0x388fba(0x2e2)](!![])),_0x359207=_0x359207[_0x388fba(0x225)](/<RealMinute>/gi,(_0x36788a,_0x4db9a7)=>TextManager[_0x388fba(0x2e2)](![])),_0x359207=_0x359207[_0x388fba(0x225)](/<RealSecondP>/gi,(_0x3a7631,_0x57bb52)=>TextManager['realTimeSecond'](!![])),_0x359207=_0x359207['replace'](/<RealSecond>/gi,(_0x245dca,_0x23c123)=>TextManager[_0x388fba(0xf4)](![])),_0x359207=_0x359207[_0x388fba(0x225)](/<RealMeridiem>/gi,(_0x5959d5,_0x16b6c1)=>TextManager[_0x388fba(0x191)]()),_0x359207=_0x359207[_0x388fba(0x225)](/<RealDayCycle>/gi,(_0x32357e,_0x4fc4fb)=>TextManager[_0x388fba(0x1ed)]()),_0x359207;},TextManager[_0x30e6d8(0x23e)]=VisuMZ[_0x30e6d8(0x2a3)]['Settings'][_0x30e6d8(0x2ea)]['Name']??_0x30e6d8(0x255),VisuMZ['DateTimeSystem']['Window_Options_addGeneralOptions']=Window_Options[_0x30e6d8(0x315)][_0x30e6d8(0x1a9)],Window_Options[_0x30e6d8(0x315)][_0x30e6d8(0x1a9)]=function(){const _0x20e5e2=_0x30e6d8;VisuMZ['DateTimeSystem'][_0x20e5e2(0xe2)][_0x20e5e2(0x251)](this),this[_0x20e5e2(0x1db)]();},Window_Options[_0x30e6d8(0x315)][_0x30e6d8(0x1db)]=function(){const _0x5bd0f8=_0x30e6d8;VisuMZ[_0x5bd0f8(0x2a3)][_0x5bd0f8(0x336)]['Options'][_0x5bd0f8(0x326)]&&this[_0x5bd0f8(0x22a)]();},Window_Options[_0x30e6d8(0x315)][_0x30e6d8(0x22a)]=function(){const _0x562483=_0x30e6d8,_0x553227=TextManager[_0x562483(0x23e)],_0x51012b='dateTimeHud';this['addCommand'](_0x553227,_0x51012b);},VisuMZ[_0x30e6d8(0x2a3)][_0x30e6d8(0x254)]=Window_ShopBuy['prototype'][_0x30e6d8(0xe8)],Window_ShopBuy[_0x30e6d8(0x315)][_0x30e6d8(0xe8)]=function(_0x3c360a){const _0x42edc5=_0x30e6d8;let _0x3a4d93=VisuMZ[_0x42edc5(0x2a3)]['Window_ShopBuy_goodsToItem'][_0x42edc5(0x251)](this,_0x3c360a);if(_0x3a4d93&&Imported[_0x42edc5(0x2aa)]){if(!VisuMZ['DateTimeSystem']['CheckGoodsAvailableToBuy'](_0x3a4d93))return null;}return _0x3a4d93;},VisuMZ[_0x30e6d8(0x2a3)][_0x30e6d8(0x29f)]=function(_0x5fee76){const _0x28846a=_0x30e6d8;if($gameMap&&$gameMap[_0x28846a(0x152)]())return!![];const _0x47e968=VisuMZ[_0x28846a(0x2a3)]['RegExp'],_0x19095b=_0x5fee76[_0x28846a(0x31f)]||'',_0xa326c8=_0x19095b[_0x28846a(0x12a)](_0x47e968[_0x28846a(0x2b0)]);if(_0xa326c8)for(const _0x386ce7 of _0xa326c8){_0x386ce7['match'](_0x47e968[_0x28846a(0x2b0)]);const _0x24a909=String(RegExp['$1']),_0x1bb7cd=String(RegExp['$2']);if(!VisuMZ[_0x28846a(0x2a3)][_0x28846a(0x18f)](_0x24a909,_0x1bb7cd))return![];}return!![];},VisuMZ['DateTimeSystem']['Window_ShopBuy_price']=Window_ShopBuy[_0x30e6d8(0x315)][_0x30e6d8(0x295)],Window_ShopBuy[_0x30e6d8(0x315)]['price']=function(_0x5b3e53){const _0x13e63f=_0x30e6d8;let _0x363594=VisuMZ[_0x13e63f(0x2a3)][_0x13e63f(0xff)][_0x13e63f(0x251)](this,_0x5b3e53);if(_0x5b3e53&&_0x363594!==0x0&&Imported[_0x13e63f(0x2aa)]){const _0x44fe3a=VisuMZ[_0x13e63f(0x2a3)]['CalcShopPriceRate'](_0x5b3e53);_0x363594=Math[_0x13e63f(0x32d)](_0x44fe3a*_0x363594);}return _0x363594;},VisuMZ[_0x30e6d8(0x2a3)][_0x30e6d8(0xf5)]=function(_0x630898){const _0x16a532=_0x30e6d8;if($gameMap&&$gameMap['isNotUsingTime']())return 0x1;const _0xb8f2dc=VisuMZ[_0x16a532(0x2a3)][_0x16a532(0x151)],_0x174142=_0x630898[_0x16a532(0x31f)]||'';let _0x16f1d0=0x1;const _0x341df7=_0x174142[_0x16a532(0x12a)](_0xb8f2dc[_0x16a532(0x161)]);if(_0x341df7)for(const _0x3940de of _0x341df7){_0x3940de[_0x16a532(0x12a)](_0xb8f2dc[_0x16a532(0x161)]);const _0x57e512=String(RegExp['$1']),_0x52c51c=Number(RegExp['$2'])*0.01;VisuMZ[_0x16a532(0x2a3)]['matchLineCondition'](_0x57e512)&&(_0x16f1d0*=_0x52c51c);}return _0x16f1d0;},VisuMZ[_0x30e6d8(0x2a3)][_0x30e6d8(0x18f)]=function(_0x5d60be,_0x16c7cd){const _0x368331=_0x30e6d8;if(_0x5d60be[_0x368331(0x12a)](/HOUR(?:|S)/i)){const _0x1d91aa=String(_0x16c7cd)[_0x368331(0x26f)](',')['map'](_0x4481c4=>Number(_0x4481c4));if(!_0x1d91aa[_0x368331(0x174)](TimeManager[_0x368331(0x1f0)]()))return![];}if(_0x5d60be[_0x368331(0x12a)](/WEEKDAY(?:|S)/i)){const _0x403dcd=String(_0x16c7cd)[_0x368331(0x26f)](',')['map'](_0x2e00c9=>Number(_0x2e00c9));if(!_0x403dcd['includes'](TimeManager[_0x368331(0x23b)]()))return![];}if(_0x5d60be[_0x368331(0x12a)](/DATE(?:|S)/i)){const _0x1ea3f2=String(_0x16c7cd)['split'](',')[_0x368331(0x25c)](_0x5b9f12=>Number(_0x5b9f12));if(!_0x1ea3f2[_0x368331(0x174)](TimeManager[_0x368331(0x17b)]()))return![];}if(_0x5d60be[_0x368331(0x12a)](/MONTH(?:|S)/i)){const _0x54430e=String(_0x16c7cd)['split'](',')[_0x368331(0x25c)](_0x269331=>Number(_0x269331));if(!_0x54430e[_0x368331(0x174)](TimeManager[_0x368331(0x2be)]()))return![];}if(_0x5d60be[_0x368331(0x12a)](/SEASON(?:|S)/i)){const _0x893caf=String(_0x16c7cd)[_0x368331(0x26f)](',')[_0x368331(0x25c)](_0x26c371=>_0x26c371[_0x368331(0x150)]()[_0x368331(0x2a5)]()),_0x4d63bf=TimeManager[_0x368331(0x2cb)]();if(_0x4d63bf===0x1&&!_0x893caf[_0x368331(0x174)]('spring'))return![];if(_0x4d63bf===0x2&&!_0x893caf['includes'](_0x368331(0x329)))return![];if(_0x4d63bf===0x3&&!_0x893caf[_0x368331(0x174)](_0x368331(0x1be)))return![];if(_0x4d63bf===0x4&&!_0x893caf[_0x368331(0x174)]('winter'))return![];}if(_0x5d60be[_0x368331(0x12a)](/CYCLE(?:|S)/i)){const _0x2cd6cc=String(_0x16c7cd)[_0x368331(0x26f)](',')['map'](_0xdbe235=>_0xdbe235[_0x368331(0x150)]()[_0x368331(0x2a5)]()),_0x400930=TimeManager[_0x368331(0x2ab)]();if(_0x400930===0x1&&!_0x2cd6cc[_0x368331(0x174)](_0x368331(0x313)))return![];if(_0x400930===0x2&&!_0x2cd6cc[_0x368331(0x174)]('day'))return![];if(_0x400930===0x3&&!_0x2cd6cc[_0x368331(0x174)](_0x368331(0x222)))return![];if(_0x400930===0x4&&!_0x2cd6cc[_0x368331(0x174)]('night'))return![];}return!![];},VisuMZ[_0x30e6d8(0x2a3)][_0x30e6d8(0x127)]=function(_0x68d159){const _0x505258=_0x30e6d8;if(_0x68d159[_0x505258(0x12a)](/SPRING MONTHS/i))return TimeManager[_0x505258(0x2cb)]()===0x1;if(_0x68d159['match'](/SUMMER MONTHS/i))return TimeManager[_0x505258(0x2cb)]()===0x2;if(_0x68d159[_0x505258(0x12a)](/AUTUMN MONTHS/i))return TimeManager[_0x505258(0x2cb)]()===0x3;if(_0x68d159['match'](/WINTER MONTHS/i))return TimeManager[_0x505258(0x2cb)]()===0x4;if(_0x68d159[_0x505258(0x12a)](/WEEKDAYS ONLY/i))return TimeManager['checkWeekdayType']()===0x1;if(_0x68d159[_0x505258(0x12a)](/WEEKENDS ONLY/i))return TimeManager[_0x505258(0x338)]()===0x2;if(_0x68d159[_0x505258(0x12a)](/DAWN HOURS/i))return TimeManager[_0x505258(0x2ab)]()===0x1;if(_0x68d159['match'](/DAY HOURS/i))return TimeManager[_0x505258(0x2ab)]()===0x2;if(_0x68d159[_0x505258(0x12a)](/DUSK HOURS/i))return TimeManager[_0x505258(0x2ab)]()===0x3;if(_0x68d159[_0x505258(0x12a)](/NIGHT HOURS/i))return TimeManager[_0x505258(0x2ab)]()===0x4;if(_0x68d159[_0x505258(0x12a)](/HOUR(?:|S)[ ](.*)/i)){const _0x1a333a=String(RegExp['$1'])['split'](',')[_0x505258(0x25c)](_0x16ab54=>Number(_0x16ab54));return _0x1a333a[_0x505258(0x174)](TimeManager[_0x505258(0x1f0)]());}if(_0x68d159[_0x505258(0x12a)](/WEEKDAY(?:|S)[ ](.*)/i)){const _0x800051=String(RegExp['$1'])[_0x505258(0x26f)](',')[_0x505258(0x25c)](_0x4a8f81=>Number(_0x4a8f81));return _0x800051[_0x505258(0x174)](TimeManager[_0x505258(0x23b)]());}if(_0x68d159[_0x505258(0x12a)](/DATE(?:|S)[ ](.*)/i)){const _0x12b011=String(RegExp['$1'])[_0x505258(0x26f)](',')['map'](_0x5eb4d5=>Number(_0x5eb4d5));return _0x12b011[_0x505258(0x174)](TimeManager[_0x505258(0x17b)]());}if(_0x68d159[_0x505258(0x12a)](/MONTH(?:|S)[ ](.*)/i)){const _0x584036=String(RegExp['$1'])[_0x505258(0x26f)](',')[_0x505258(0x25c)](_0x9c4f21=>Number(_0x9c4f21));return _0x584036[_0x505258(0x174)](TimeManager[_0x505258(0x2be)]());}return![];};