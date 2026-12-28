{
  const ICON = {
    search:
      "M796-121 533-384q-30 26-70 40.5T378-329q-108 0-183-75t-75-181q0-106 75-181t182-75q106 0 180.5 75T632-585q0 43-14 83t-42 75l264 262-44 44ZM377-389q81 0 138-57.5T572-585q0-81-57-138.5T377-781q-82 0-139.5 57.5T180-585q0 81 57.5 138.5T377-389Z",
    connecting_airports:
      "m249-409 78-205H184l-56 82H80l38-133-38-132h48l56 82h143l-78-205h60l143 205h132q21 0 36 14.5t15 35.5q0 21-15 36t-36 15H452L309-409h-60ZM652-40 509-245H377q-21 0-36-15t-15-36q0-21 15-35.5t36-14.5h132l143-205h60l-79 205h144l56-82h47l-38 132 38 133h-47l-56-82H633l79 205h-60Z",
    favorite:
      "m480-121-41-37q-105.77-97.12-174.88-167.56Q195-396 154-451.5T96.5-552Q80-597 80-643q0-90.15 60.5-150.58Q201-854 290-854q57 0 105.5 27t84.5 78q42-54 89-79.5T670-854q89 0 149.5 60.42Q880-733.15 880-643q0 46-16.5 91T806-451.5Q765-396 695.88-325.56 626.77-255.12 521-158l-41 37Zm0-79q101.24-93 166.62-159.5Q712-426 750.5-476t54-89.14q15.5-39.13 15.5-77.72 0-66.14-42-108.64T670.22-794q-51.52 0-95.37 31.5T504-674h-49q-26-56-69.85-88-43.85-32-95.37-32Q224-794 182-751.5t-42 108.82q0 38.68 15.5 78.18 15.5 39.5 54 90T314-358q66 66 166 158Zm0-297Z",
    help: "M511-258q11-11 11-27t-11-27q-11-11-27-11t-27 11q-11 11-11 27t11 27q11 11 27 11t27-11Zm-62-135h59q0-26 6.5-47.5T555-490q31-26 44-51t13-55q0-53-34.5-85T486-713q-49 0-86.5 24.5T345-621l53 20q11-28 33-43.5t52-15.5q34 0 55 18.5t21 47.5q0 22-13 41.5T508-512q-30 26-44.5 51.5T449-393Zm31 313q-82 0-155-31.5t-127.5-86Q143-252 111.5-325T80-480q0-83 31.5-156t86-127Q252-817 325-848.5T480-880q83 0 156 31.5T763-763q54 54 85.5 127T880-480q0 82-31.5 155T763-197.5q-54 54.5-127 86T480-80Zm0-60q142 0 241-99.5T820-480q0-142-99-241t-241-99q-141 0-240.5 99T140-480q0 141 99.5 240.5T480-140Zm0-340Z",
    account_circle:
      "M222-255q63-44 125-67.5T480-346q71 0 133.5 23.5T739-255q44-54 62.5-109T820-480q0-145-97.5-242.5T480-820q-145 0-242.5 97.5T140-480q0 61 19 116t63 109Zm160.5-234.5Q343-529 343-587t39.5-97.5Q422-724 480-724t97.5 39.5Q617-645 617-587t-39.5 97.5Q538-450 480-450t-97.5-39.5ZM480-80q-82 0-155-31.5t-127.5-86Q143-252 111.5-325T80-480q0-83 31.5-155.5t86-127Q252-817 325-848.5T480-880q83 0 155.5 31.5t127 86q54.5 54.5 86 127T880-480q0 82-31.5 155t-86 127.5q-54.5 54.5-127 86T480-80Zm107.5-76Q640-172 691-212q-51-36-104-55t-107-19q-54 0-107 19t-104 55q51 40 103.5 56T480-140q55 0 107.5-16Zm-52-375.5Q557-553 557-587t-21.5-55.5Q514-664 480-664t-55.5 21.5Q403-621 403-587t21.5 55.5Q446-510 480-510t55.5-21.5ZM480-587Zm0 374Z",
    flight_takeoff:
      "M120-120v-60h720v60H120Zm66-210L43-568l79-22 117 98 165-45-214-285 98-26 310 260 184-50q29-7 53.5 8t32.5 44q8 28-5.5 52.5T822-501L186-330Z",
    flight_land:
      "M120-120v-60h720v60H120Zm633-209L120-510v-278l79 22 50 144 164 47-36-355 97 28 132 383 183 52q22 7 36.5 25.5T840-398q0 32-25.5 56T753-329Z",
    account_box:
      "M180-217q60-56 136-90.5T480-342q88 0 164 34.5T780-217v-563H180v563Zm400-244q40-40 40-98t-40-98q-40-40-98-40t-98 40q-40 40-40 98t40 98q40 40 98 40t98-40ZM180-120q-24 0-42-18t-18-42v-600q0-24 18-42t42-18h600q24 0 42 18t18 42v600q0 24-18 42t-42 18H180Zm43-60h513q-62-53-125.5-77.5T480-282q-67 0-130.5 24.5T223-180Zm204-324q-23-23-23-55t23-55q23-23 55-23t55 23q23 23 23 55t-23 55q-23 23-55 23t-55-23Zm53 5Z",
    add: "M450-450H200v-60h250v-250h60v250h250v60H510v250h-60v-250Z",
    remove: "M200-450v-60h560v60H200Z",
    calendar_today:
      "M180-80q-24 0-42-18t-18-42v-620q0-24 18-42t42-18h65v-60h65v60h340v-60h65v60h65q24 0 42 18t18 42v620q0 24-18 42t-42 18H180Zm0-60h600v-430H180v430Zm0-490h600v-130H180v130Zm0 0v-130 130Z",
    arrow_forward_ios: "m304-82-56-57 343-343-343-343 56-57 400 400L304-82Z",
    arrow_back_ios_new: "M655-80 255-480l400-400 56 57-343 343 343 343-56 57Z",
    tune: "M427-120v-225h60v83h353v60H487v82h-60Zm-307-82v-60h247v60H120Zm187-166v-82H120v-60h187v-84h60v226h-60Zm120-82v-60h413v60H427Zm166-165v-225h60v82h187v60H653v83h-60Zm-473-83v-60h413v60H120Z",
    edit: "M180-180h44l472-471-44-44-472 471v44Zm-60 60v-128l575-574q8-8 19-12.5t23-4.5q11 0 22 4.5t20 12.5l44 44q9 9 13 20t4 22q0 11-4.5 22.5T823-694L248-120H120Zm659-617-41-41 41 41Zm-105 64-22-22 44 44-22-22Z",
    luggage:
      "M260-120q-24.75 0-42.37-17.63Q200-155.25 200-180v-480q0-24.75 17.63-42.38Q235.25-720 260-720h105v-100q0-24.75 17.63-42.38Q400.25-880 425-880h110q24.75 0 42.38 17.62Q595-844.75 595-820v100h105q24.75 0 42.38 17.62Q760-684.75 760-660v480q0 24.75-17.62 42.37Q724.75-120 700-120q0 17-11.5 28.5T660-80q-17 0-28.5-11.5T620-120H340q0 17-11.5 28.5T300-80q-17 0-28.5-11.5T260-120Zm0-60h440v-480H260v480Zm105-60h60v-360h-60v360Zm170 0h60v-360h-60v360ZM425-720h110v-100H425v100Zm55 300Z",
    work: "M140-120q-24 0-42-18t-18-42v-480q0-24 18-42t42-18h180v-100q0-24 18-42t42-18h200q24 0 42 18t18 42v100h180q24 0 42 18t18 42v480q0 24-18 42t-42 18H140Zm0-60h680v-480H140v480Zm240-540h200v-100H380v100ZM140-180v-480 480Z",
    error:
      "M503.5-289.48q9.5-9.48 9.5-23.5t-9.48-23.52q-9.48-9.5-23.5-9.5t-23.52 9.48q-9.5 9.48-9.5 23.5t9.48 23.52q9.48 9.5 23.5 9.5t23.52-9.48ZM453-433h60v-253h-60v253Zm27.27 353q-82.74 0-155.5-31.5Q252-143 197.5-197.5t-86-127.34Q80-397.68 80-480.5t31.5-155.66Q143-709 197.5-763t127.34-85.5Q397.68-880 480.5-880t155.66 31.5Q709-817 763-763t85.5 127Q880-563 880-480.27q0 82.74-31.5 155.5Q817-252 763-197.68q-54 54.31-127 86Q563-80 480.27-80Zm.23-60Q622-140 721-239.5t99-241Q820-622 721.19-721T480-820q-141 0-240.5 98.81T140-480q0 141 99.5 240.5t241 99.5Zm-.5-340Z",
    close_small: "m300-258-42-42 180-180-180-179 42-42 180 180 179-180 42 42-180 179 180 180-42 42-179-180-180 180Z",
    check: "M378-246 154-470l43-43 181 181 384-384 43 43-427 427Z",
    acute:
      "M600-160q-134 0-227-93t-93-227q0-134 93-227t227-93q134 0 227 93t93 227q0 134-93 227t-227 93Zm-.24-60Q708-220 784-295.76q76-75.77 76-184Q860-588 784.24-664q-75.77-76-184-76Q492-740 416-664.24q-76 75.77-76 184Q340-372 415.76-296q75.77 76 184 76ZM702-337l42-42-114-114v-147h-60v172l132 131ZM80-610v-60h160v60H80ZM40-450v-60h200v60H40Zm40 160v-60h160v60H80Zm520-190Z",
    share:
      "M686-80q-47.5 0-80.75-33.25T572-194q0-8 5-34L278-403q-16.28 17.34-37.64 27.17Q219-366 194-366q-47.5 0-80.75-33T80-480q0-48 33.25-81T194-594q24 0 45 9.3 21 9.29 37 25.7l301-173q-2-8-3.5-16.5T572-766q0-47.5 33.25-80.75T686-880q47.5 0 80.75 33.25T800-766q0 47.5-33.25 80.75T686-652q-23.27 0-43.64-9Q622-670 606-685L302-516q3 8 4.5 17.5t1.5 18q0 8.5-1 16t-3 15.5l303 173q16-15 36.09-23.5 20.1-8.5 43.07-8.5Q734-308 767-274.75T800-194q0 47.5-33.25 80.75T686-80Zm.04-60q22.96 0 38.46-15.54 15.5-15.53 15.5-38.5 0-22.96-15.54-38.46-15.53-15.5-38.5-15.5-22.96 0-38.46 15.54-15.5 15.53-15.5 38.5 0 22.96 15.54 38.46 15.53 15.5 38.5 15.5Zm-492-286q22.96 0 38.46-15.54 15.5-15.53 15.5-38.5 0-22.96-15.54-38.46-15.53-15.5-38.5-15.5-22.96 0-38.46 15.54-15.5 15.53-15.5 38.5 0 22.96 15.54 38.46 15.53 15.5 38.5 15.5ZM724.5-727.54q15.5-15.53 15.5-38.5 0-22.96-15.54-38.46-15.53-15.5-38.5-15.5-22.96 0-38.46 15.54-15.5 15.53-15.5 38.5 0 22.96 15.54 38.46 15.53 15.5 38.5 15.5 22.96 0 38.46-15.54ZM686-194ZM194-480Zm492-286Z",
    credit_card:
      "M880-740v520q0 24-18 42t-42 18H140q-24 0-42-18t-18-42v-520q0-24 18-42t42-18h680q24 0 42 18t18 42ZM140-631h680v-109H140v109Zm0 129v282h680v-282H140Zm0 282v-520 520Z",
    download:
      "M480-313 287-506l43-43 120 120v-371h60v371l120-120 43 43-193 193ZM220-160q-24 0-42-18t-18-42v-143h60v143h520v-143h60v143q0 24-18 42t-42 18H220Z",
    airplane_ticket:
      "m348-325 368-101q17-5 25-16t3-28q-5-17-18-23.5t-28.8-2.37L594-469 428-631l-52 12 103 181-111 31-52-43-29 10 61 115Zm472 165H140q-24.75 0-42.37-17.63Q80-195.25 80-220v-153q37-8 61.5-37.5T166-480q0-40-24.5-70T80-587v-153q0-24.75 17.63-42.38Q115.25-800 140-800h680q24.75 0 42.38 17.62Q880-764.75 880-740v520q0 24.75-17.62 42.37Q844.75-160 820-160Zm0-60v-520H140v109q39 26 62.5 65t23.5 86q0 47-23.5 86T140-329v109h680ZM480-480Z",
    info: "M453-280h60v-240h-60v240Zm50.5-323.2q9.5-9.2 9.5-22.8 0-14.45-9.48-24.22-9.48-9.78-23.5-9.78t-23.52 9.78Q447-640.45 447-626q0 13.6 9.48 22.8 9.48 9.2 23.5 9.2t23.52-9.2ZM480.27-80q-82.74 0-155.5-31.5Q252-143 197.5-197.5t-86-127.34Q80-397.68 80-480.5t31.5-155.66Q143-709 197.5-763t127.34-85.5Q397.68-880 480.5-880t155.66 31.5Q709-817 763-763t85.5 127Q880-563 880-480.27q0 82.74-31.5 155.5Q817-252 763-197.68q-54 54.31-127 86Q563-80 480.27-80Zm.23-60Q622-140 721-239.5t99-241Q820-622 721.19-721T480-820q-141 0-240.5 98.81T140-480q0 141 99.5 240.5t241 99.5Zm-.5-340Z",
    keyboard_arrow_down: "M480-344 240-584l43-43 197 197 197-197 43 43-240 240Z",
    lock: "M220-80q-24.75 0-42.37-17.63Q160-115.25 160-140v-434q0-24.75 17.63-42.38Q195.25-634 220-634h70v-96q0-78.85 55.61-134.42Q401.21-920 480.11-920q78.89 0 134.39 55.58Q670-808.85 670-730v96h70q24.75 0 42.38 17.62Q800-598.75 800-574v434q0 24.75-17.62 42.37Q764.75-80 740-80H220Zm0-60h520v-434H220v434Zm314.5-162.03Q557-324.06 557-355q0-30-22.67-54.5t-54.5-24.5q-31.83 0-54.33 24.5t-22.5 55q0 30.5 22.67 52.5t54.5 22q31.83 0 54.33-22.03ZM350-634h260v-96q0-54.17-37.88-92.08-37.88-37.92-92-37.92T388-822.08q-38 37.91-38 92.08v96ZM220-140v-434 434Z",
    swap_horiz:
      "M273-160 80-353l193-193 42 42-121 121h316v60H194l121 121-42 42Zm414-254-42-42 121-121H450v-60h316L645-758l42-42 193 193-193 193Z",
    flight:
      "M285-80v-83l124-86v-172L80-288v-102l329-231v-188q0-29 21-50t50-21q29 0 50 21t21 50v188l329 231v102L551-421v172l123 86v83l-194-59-195 59Z",
    "favorite-fill":
      "m480-121-41-37q-106-97-175-167.5t-110-126Q113-507 96.5-552T80-643q0-90 60.5-150.5T290-854q57 0 105.5 27t84.5 78q42-54 89-79.5T670-854q89 0 149.5 60.5T880-643q0 46-16.5 91T806-451.5q-41 55.5-110 126T521-158l-41 37Z",
    send: "M120-160v-640l760 320-760 320Zm60-93 544-227-544-230v168l242 62-242 60v167Zm0 0v-457 457Z",
    restart_alt:
      "M451-122q-123-10-207-101t-84-216q0-77 35.5-145T295-695l43 43q-56 33-87 90.5T220-439q0 100 66 173t165 84v60Zm60 0v-60q100-12 165-84.5T741-439q0-109-75.5-184.5T481-699h-20l60 60-43 43-133-133 133-133 43 43-60 60h20q134 0 227 93.5T801-439q0 125-83.5 216T511-122Z",
    notifications:
      "M160-200v-60h80v-304q0-84 49.5-150.5T420-798v-22q0-25 17.5-42.5T480-880q25 0 42.5 17.5T540-820v22q81 17 130.5 83.5T720-564v304h80v60H160Zm320-302Zm0 422q-33 0-56.5-23.5T400-160h160q0 33-23.5 56.5T480-80ZM300-260h360v-304q0-75-52.5-127.5T480-744q-75 0-127.5 52.5T300-564v304Z",
    accessibility_new:
      "M428.5-755.5Q407-777 407-807t21.5-51.5Q450-880 480-880t51.5 21.5Q553-837 553-807t-21.5 51.5Q510-734 480-734t-51.5-21.5ZM373-80v-533q-68-5-131.5-14T120-650l15-60q85 20 169 28.5t176 8.5q92 0 176-8.5T825-710l15 60q-58 14-121.5 23T587-613v533h-60v-260h-94v260h-60Z",
    public:
      "M324-111.5Q251-143 197-197t-85.5-127Q80-397 80-480t31.5-156Q143-709 197-763t127-85.5Q397-880 480-880t156 31.5Q709-817 763-763t85.5 127Q880-563 880-480t-31.5 156Q817-251 763-197t-127 85.5Q563-80 480-80t-156-31.5ZM437-141v-82q-35 0-59-26t-24-61v-44L149-559q-5 20-7 39.5t-2 39.5q0 130 84.5 227T437-141Zm294-108q44-48 66.5-107.5T820-480q0-106-58-192.5T607-799v18q0 35-24 61t-59 26h-87v87q0 17-13.5 28T393-568h-83v88h258q17 0 28 13t11 30v127h43q29 0 51 17t30 44Z",
    gavel:
      "M160-120v-60h480v60H160Zm222-212L160-554l70-72 224 222-72 72Zm254-254L414-810l72-70 222 222-72 72Zm202 426L302-696l42-42 536 536-42 42Z",
    shield:
      "M480-81q-140-35-230-162.5T160-523v-238l320-120 320 120v238q0 152-90 279.5T480-81Zm0-62q115-38 187.5-143.5T740-523v-196l-260-98-260 98v196q0 131 72.5 236.5T480-143Zm0-337Z",
    undo: "M259-200v-60h310q70 0 120.5-46.5T740-422q0-69-50.5-115.5T569-584H274l114 114-42 42-186-186 186-186 42 42-114 114h294q95 0 163.5 64T800-422q0 94-68.5 158T568-200H259Z",
    description:
      "M319-250h322v-60H319v60Zm0-170h322v-60H319v60ZM220-80q-24 0-42-18t-18-42v-680q0-24 18-42t42-18h361l219 219v521q0 24-18 42t-42 18H220Zm331-554v-186H220v680h520v-494H551ZM220-820v186-186 680-680Z",
    delete:
      "M261-120q-24.75 0-42.37-17.63Q201-155.25 201-180v-570h-41v-60h188v-30h264v30h188v60h-41v570q0 24-18 42t-42 18H261Zm438-630H261v570h438v-570ZM367-266h60v-399h-60v399Zm166 0h60v-399h-60v399ZM261-750v570-570Z",
    event_seat:
      "M160-120v-220h640v220h-60v-160H220v160h-60Zm9.88-290q-20.88 0-35.38-14.62-14.5-14.62-14.5-35.5 0-20.88 14.62-35.38 14.62-14.5 35.5-14.5 20.88 0 35.38 14.62 14.5 14.62 14.5 35.5 0 20.88-14.62 35.38-14.62 14.5-35.5 14.5ZM280-400v-380q0-24.75 17.63-42.38Q315.25-840 340-840h280q24.75 0 42.38 17.62Q680-804.75 680-780v380H280Zm474.5-24.62q-14.5-14.62-14.5-35.5 0-20.88 14.62-35.38 14.62-14.5 35.5-14.5 20.88 0 35.38 14.62 14.5 14.62 14.5 35.5 0 20.88-14.62 35.38-14.62 14.5-35.5 14.5-20.88 0-35.38-14.62ZM340-460h280v-320H340v320Zm0 0h280-280Z",
  };
  const $ = (i) => document.getElementById(i),
    esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => "&#" + c.charCodeAt(0) + ";");
  const I = (n, s = 24) =>
    `<svg width="${s}" height="${s}" viewBox="0 -960 960 960" fill="currentColor" aria-hidden="true"><path d="${ICON[n]}"/></svg>`;
  const usd = (n) => "$" + n.toLocaleString("es-AR", { useGrouping: "always" }) + " USD";
  // Ciudad, aeropuerto, país, bandera, lat, lon, aeropuerto grande
  const DEST = {
    BUE: ["Buenos Aires", "Aeropuerto de Ezeiza", "Argentina", "ar", -34.8, -58.5, 1],
    COR: ["Córdoba", "Aeropuerto Ingeniero Taravella", "Argentina", "ar", -31.3, -64.2, 0],
    NQN: ["Neuquén", "Aeropuerto Presidente Perón", "Argentina", "ar", -38.9, -68.2, 0],
    FRA: ["Fráncfort", "Aeropuerto de Fráncfort", "Alemania", "de", 50, 8.6, 1],
    GRU: ["San Pablo", "Aeropuerto de Guarulhos", "Brasil", "br", -23.4, -46.5, 1],
    GIG: ["Río de Janeiro", "Aeropuerto de Galeão", "Brasil", "br", -22.8, -43.2, 1],
    SCL: ["Santiago", "Aeropuerto Arturo Merino Benítez", "Chile", "cl", -33.4, -70.8, 1],
    BOG: ["Bogotá", "Aeropuerto El Dorado", "Colombia", "co", 4.7, -74.1, 1],
    MAD: ["Madrid", "Aeropuerto Adolfo Suárez Madrid-Barajas", "España", "es", 40.5, -3.6, 1],
    BCN: ["Barcelona", "Aeropuerto Josep Tarradellas Barcelona", "España", "es", 41.3, 2.1, 1],
    MIA: ["Miami", "Aeropuerto Internacional de Miami", "Estados Unidos", "us", 25.8, -80.3, 1],
    JFK: ["Nueva York", "Aeropuerto John F. Kennedy", "Estados Unidos", "us", 40.6, -73.8, 1],
    CDG: ["París", "Aeropuerto Charles de Gaulle", "Francia", "fr", 49, 2.5, 1],
    FCO: ["Roma", "Aeropuerto Leonardo da Vinci, Fiumicino", "Italia", "it", 41.8, 12.2, 1],
    MXP: ["Milán", "Aeropuerto de Malpensa", "Italia", "it", 45.6, 8.7, 1],
    MEX: ["Ciudad de México", "Aeropuerto Benito Juárez", "México", "mx", 19.4, -99.1, 1],
    CUN: ["Cancún", "Aeropuerto de Cancún", "México", "mx", 21, -86.9, 0],
    LIM: ["Lima", "Aeropuerto Jorge Chávez", "Perú", "pe", -12, -77.1, 1],
    LIS: ["Lisboa", "Aeropuerto Humberto Delgado", "Portugal", "pt", 38.8, -9.1, 1],
    LHR: ["Londres", "Aeropuerto de Heathrow", "Reino Unido", "gb", 51.5, -0.5, 1],
    MVD: ["Montevideo", "Aeropuerto de Carrasco", "Uruguay", "uy", -34.8, -56, 1],
  };
  const flag = (k) => "f-" + DEST[k][3];
  // País: nombre, prefijo, bancos que emiten Visa y Mastercard
  const LAND = {
    ar: [
      "Argentina",
      "54",
      [
        "Banco Galicia",
        "Santander",
        "BBVA",
        "Banco Nación",
        "Banco Macro",
        "ICBC",
        "Banco Provincia",
        "Banco Ciudad",
        "Banco Patagonia",
        "Supervielle",
      ],
    ],
    de: ["Alemania", "49", ["Commerzbank", "Deutsche Bank", "DKB"]],
    br: ["Brasil", "55", ["Banco do Brasil", "Bradesco", "Itaú", "Nubank"]],
    cl: ["Chile", "56", ["Banco de Chile", "BancoEstado", "Bci", "Santander"]],
    co: ["Colombia", "57", ["Banco de Bogotá", "Bancolombia", "BBVA", "Davivienda"]],
    es: ["España", "34", ["BBVA", "CaixaBank", "Sabadell", "Santander"]],
    us: ["Estados Unidos", "1", ["Bank of America", "Chase", "Citi", "Wells Fargo"]],
    fr: ["Francia", "33", ["BNP Paribas", "Crédit Agricole", "Société Générale"]],
    it: ["Italia", "39", ["Banco BPM", "Intesa Sanpaolo", "UniCredit"]],
    mx: ["México", "52", ["Banamex", "Banorte", "BBVA", "Santander"]],
    pe: ["Perú", "51", ["BBVA", "BCP", "Interbank", "Scotiabank"]],
    pt: ["Portugal", "351", ["Caixa Geral de Depósitos", "Millennium bcp", "Novo Banco"]],
    gb: ["Reino Unido", "44", ["Barclays", "HSBC", "Lloyds Bank", "NatWest"]],
    uy: ["Uruguay", "598", ["BBVA", "BROU", "Itaú", "Santander"]],
  };
  const landOf = (n) => Object.keys(LAND).find((k) => LAND[k][0] == n),
    lands = Object.values(LAND).map((x) => x[0]);
  const BR = {
    visa: ["Visa", "4242 4242 4242 4242"],
    mc: ["Mastercard", "5555 5555 5555 4444"],
    amex: ["American Express", "3782 822463 10005"],
    naranja: ["Naranja X", "Tarjeta de prueba"],
  };
  const brands = () =>
    S.pay == "debito" ? ["visa", "mc"] : S.ci == "ar" ? ["visa", "mc", "amex", "naranja"] : ["visa", "mc", "amex"];
  const banks = () =>
    S.br == "naranja"
      ? ["Naranja X"]
      : S.br == "amex"
        ? [
            "American Express",
            ...(S.ci == "ar" ? ["Santander", "Banco Galicia", "Banco Macro", "Banco Patagonia"] : []),
          ]
        : LAND[S.ci][2];
  const MES = [
      "Enero",
      "Febrero",
      "Marzo",
      "Abril",
      "Mayo",
      "Junio",
      "Julio",
      "Agosto",
      "Septiembre",
      "Octubre",
      "Noviembre",
      "Diciembre",
    ],
    DIA = ["Dom", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"];
  const pad = (n) => String(n).padStart(2, "0"),
    iso = (y, m, d) => {
      const x = new Date(y, m, d);
      return x.getFullYear() + "-" + pad(x.getMonth() + 1) + "-" + pad(x.getDate());
    },
    P = (s) => {
      const [y, m, d] = s.split("-");
      return new Date(+y, m - 1, +d);
    };
  const fd = (s) => {
    if (!s) return "Día / Mes / Año";
    const x = P(s);
    return `${DIA[x.getDay()]}, ${x.getDate()} ${MES[x.getMonth()].slice(0, 3)} ${x.getFullYear()}`;
  };
  const today = () => {
    const x = new Date();
    return iso(x.getFullYear(), x.getMonth(), x.getDate());
  };
  // Vuelos ficticios: hora, precio, promo, escala, duración en horas, equipaje, cargo por cambio (null: no permite), devolución %
  const F = (id, h, p, pro, via, dur, bag, chg, ref, al) => ({ id, h, p, pro, via, dur, bag, chg, ref, al });
  const AIR = {
    AR: "Aerolíneas Argentinas",
    LA: "LATAM",
    G3: "GOL",
    IB: "Iberia",
    UX: "Air Europa",
    TP: "TAP Air Portugal",
    AF: "Air France",
    AZ: "ITA Airways",
    LH: "Lufthansa",
    BA: "British Airways",
    AA: "American Airlines",
    DL: "Delta",
    AM: "Aeroméxico",
    AV: "Avianca",
    JA: "JetSMART",
  };
  // Qué aerolínea opera: la del aeropuerto de escala, o las del país de destino y de salida si es directo
  const HUB = { GRU: "G3", LIS: "TP", LIM: "LA", BOG: "AV", MAD: "IB", SCL: "LA" },
    HOME = {
      ar: ["AR"],
      es: ["IB", "UX"],
      it: ["AZ"],
      fr: ["AF"],
      de: ["LH"],
      gb: ["BA"],
      us: ["AA", "DL"],
      mx: ["AM"],
      br: ["G3", "LA"],
      cl: ["LA"],
      pe: ["LA"],
      co: ["AV"],
      pt: ["TP"],
      uy: [],
    };
  const logo = (al, c = "", n = 0) =>
    `<img class="lg ${c}" src="a/l-${al}.${al == "JA" ? "png" : "svg"}" alt="${n ? "" : AIR[al]}">`;
  const km = (a, b) => {
    const [p, q] = [DEST[a], DEST[b]],
      R = Math.PI / 180,
      x =
        Math.sin(((q[4] - p[4]) * R) / 2) ** 2 +
        Math.cos(p[4] * R) * Math.cos(q[4] * R) * Math.sin(((q[5] - p[5]) * R) / 2) ** 2;
    return 12742 * Math.asin(Math.sqrt(x));
  };
  const T = (h) => (h < 6 ? Math.round(h * 2) / 2 : Math.round(h)),
    durT = (h) => Math.floor(h) + "\u00a0h" + (h % 1 ? " 30\u00a0min" : "");
  // Precio y duración salen de la distancia. Buenos Aires-Madrid conserva los precios del diseño
  function gen(leg) {
    const { a, b } = LI(leg),
      d = km(a, b),
      near = d < 1500,
      k = (90 + (1910 * d) / km("BUE", "MAD")) / 2000,
      $p = (x) => Math.max(10, Math.round((x * k) / 10) * 10),
      hub = ["GRU", "LIS", "LIM", "BOG", "MAD", "SCL"]
        .filter((h) => h != a && h != b)
        .sort((x, y) => km(a, x) + km(x, b) - km(a, y) - km(y, b)),
      dir = near || (DEST[a][6] && DEST[b][6]),
      A = DEST[leg == "vuelta" ? b : a][3],
      B = DEST[leg == "vuelta" ? a : b][3],
      own = [...new Set([...HOME[B], ...HOME[A]])],
      reg = ["ar", "br", "cl", "co", "pe", "uy"].includes(A) && ["ar", "br", "cl", "co", "pe", "uy"].includes(B);
    const who = (id, v) => {
      const n = +id[1];
      return v ? HUB[v] : reg && n % 2 ? "JA" : own.length ? own[(n % 2 ? 2 : n / 2 - 1) % own.length] : "JA";
    };
    const mk = (id, h, p, pro, stop, bag, c, ref) => {
      const v = near ? 0 : stop ? hub[stop - 1] : dir ? 0 : hub[0];
      return F(
        id,
        h,
        $p(p),
        pro,
        v ? DEST[v][0] : "",
        v ? T((km(a, v) + km(v, b)) / 850 + 3.5) : Math.max(1, T(d / 850 + 0.6)),
        bag,
        c ? $p(c) : 0,
        ref,
        who(id, v),
      );
    };
    const R =
      leg == "ida" || (leg[0] == "m" && +leg[1] % 2 == 0)
        ? [
            mk("i1", "14.00", 2000, 1, 1, 0, 120, 0),
            mk("i2", "15.00", 3000, 1, 0, 2, 0, 80),
            mk("i3", "17.00", 3000, 0, 2, 2, 60, 50),
            mk("i4", "19.00", 3000, 0, 0, 1, 0, 50),
            mk("i5", "20.00", 3000, 0, 1, 2, 60, 50),
          ]
        : [
            mk("v1", "11.00", 2000, 1, 1, 0, 120, 0),
            mk("v2", "13.00", 3000, 0, 0, 2, 0, 80),
            mk("v3", "18.00", 3000, 0, 2, 2, 60, 50),
            mk("v4", "21.00", 3000, 0, 0, 1, 0, 50),
          ];
    return leg[0] == "m" ? R.map((f) => ({ ...f, id: "abcd"[leg[1]] + f.id[1] })) : R;
  }
  // Un tramo es ida, vuelta o m0 a m3 (multidestino). Todo el flujo lee de acá: desde, hasta, fecha y nombre
  const LI = (l) => {
    if (l == "ida") return { a: S.from, b: S.dest, d: S.go, n: "Ida" };
    if (l == "vuelta") return { a: S.dest, b: S.from, d: S.back, n: "Vuelta" };
    const i = +l[1],
      t = S.tr[i];
    return { a: t.a, b: t.b, d: t.d, n: "Tramo " + (i + 1) };
  };
  const legOf = (id) => (id[0] == "i" ? "ida" : id[0] == "v" ? "vuelta" : "m" + "abcd".indexOf(id[0]));
  const DATA = new Proxy(
    {},
    {
      get: (_, l) => {
        if (S.promo) return [deal(S.promo)[l]];
        const x = LI(l);
        if (!x.a || !x.b) return [];
        const L = gen(l),
          p = S.pin;
        if (p && l == "ida" && S.kind == "ow" && p.a == x.a && p.b == x.b && p.d == x.d) {
          const i = L.findIndex((f) => f.h == p.f.h && f.al == p.f.al);
          if (i < 0) L.push({ ...p.f, id: "i9" });
          else L[i] = { ...p.f, id: L[i].id };
        }
        return L;
      },
    },
  );
  const setDate = (l, d) => {
    if (l == "ida") {
      S.go = d;
      if (S.back <= S.go) S.back = "";
    } else if (l == "vuelta") S.back = d;
    else {
      const i = +l[1];
      S.tr[i].d = d;
      S.tr.forEach((t, j) => {
        if (j > i && t.d && t.d < d) t.d = "";
      });
    }
  };
  const NUM = {
      ip: 3190,
      vp: 3191,
      i1: 3168,
      i2: 3170,
      i3: 3174,
      i4: 3180,
      i5: 3182,
      v1: 3169,
      v2: 3171,
      v3: 3175,
      v4: 3181,
    },
    num = (f) => f.al + " " + (f.no || NUM[f.id] || 3200 + "abcd".indexOf(f.id[0]) * 10 + +f.id[1]);
  // Favoritos: se guardan en este navegador. Cada guardado lleva todo lo que hace falta para retomarlo
  const loadF = () => {
      try {
        const L = JSON.parse(localStorage.getItem("vg-fav") || "[]");
        return Array.isArray(L) ? L.filter((x) => x && "pdrv".includes(x.t)) : [];
      } catch {
        return [];
      }
    },
    saveF = () => {
      try {
        localStorage.setItem("vg-fav", JSON.stringify(S.fav));
      } catch {}
    };
  // Cuenta: viajes y preferencias quedan en este navegador. El documento y el contacto no se guardan
  const ls = (k, d) => {
      try {
        return JSON.parse(localStorage.getItem(k)) || d;
      } catch {
        return d;
      }
    },
    put = (k, v) => {
      try {
        localStorage.setItem(k, JSON.stringify(v));
      } catch {}
    };
  const USER = {
    n: "Jorge Luis",
    a: "López",
    dt: "DNI",
    doc: "11.895.672",
    mail: "jorge.lopez@ejemplo.com",
    tel: "115674896",
    pa: "Argentina",
    as: "No",
  };
  const fresh = () => ({
    v: "home",
    country: "ar",
    from: "BUE",
    dest: "MAD",
    ci: "ar",
    br: "visa",
    bk: "",
    chip: "todas",
    promo: "",
    kind: "rt",
    tr: null,
    err: null,
    pax: 1,
    go: "",
    back: "",
    leg: "ida",
    cal: "",
    sel: { ida: "", vuelta: "" },
    sort: "",
    air: "",
    pq: "",
    direct: false,
    bagf: false,
    pi: 0,
    people: [],
    pay: "credito",
    fav: loadF(),
    trips: ls("vg-trips", []),
    pref: { size: 0, hc: false, rm: false, n1: true, n3: false, n4: false, ...ls("vg-pref", {}) },
    user: { ...USER },
    tid: "",
    ck: null,
    doc: "",
    tb: "done",
    okc: 0,
    bought: 0,
    px0: 0,
    fchip: "todo",
    pin: null,
    ret: "",
    hv: "home",
    hs: 0,
    ty: "",
    log: [],
    det: "",
    tab: "ida",
    find: 0,
    q: "",
    recent: [],
  });
  let S = fresh(),
    tm,
    tt;
  const legs = () => (S.kind == "ow" ? ["ida"] : S.kind == "mu" ? S.tr.map((_, i) => "m" + i) : ["ida", "vuelta"]),
    find = (id) => (id ? DATA[legOf(id)].find((f) => f.id == id) : undefined),
    nextLeg = (l) => legs()[legs().indexOf(l) + 1],
    route = (l) => {
      const x = LI(l);
      return x.a + " a " + (x.b || "?");
    };
  const picked = () =>
      legs()
        .map((l) => find(S.sel[l]))
        .filter(Boolean),
    total = () => picked().reduce((a, f) => a + f.p, 0) * S.pax;
  const stop = (f) => (f.via ? "1 escala en " + f.via : "Directo"),
    bagT = (f) => ["Solo mochila o cartera", "Mochila y equipaje de mano", "Equipaje de mano y valija de 23 kg"][f.bag];
  const chg = (f) =>
    f.chg
      ? "Cambiar la fecha cuesta " + usd(f.chg) + " más la diferencia de tarifa"
      : "Permite cambios, solo se paga la diferencia de tarifa";
  const ref = (f) => (f.ref ? "Si cancelás, te devuelven el " + f.ref + "%" : "No permite cancelación con devolución");
  const list = () =>
    DATA[S.leg]
      .filter(
        (f) => f.id == S.sel[S.leg] || ((!S.air || f.al == S.air) && (!S.direct || !f.via) && (!S.bagf || f.bag == 2)),
      )
      .sort((a, b) => (S.sort == "precio" ? a.p - b.p : S.sort == "dur" ? a.dur - b.dur : a.h.localeCompare(b.h)));
  const bump = (e) => {
    if (!e) return;
    e.classList.remove("bp");
    void e.offsetWidth;
    e.classList.add("bp");
  };
  const toast = (t, a, l) => {
    clearTimeout(tt);
    $("toast").textContent = t;
    if (a) $("toast").insertAdjacentHTML("beforeend", `<button data-a="${a}">${l}</button>`);
    $("toast").style.bottom =
      $("app").getBoundingClientRect().bottom - $("m").getBoundingClientRect().bottom + 12 + "px";
    bump($("toast"));
    tt = setTimeout(() => ($("toast").textContent = ""), 4200);
  };

  // Componentes de la librería
  let stepWas = 0;
  const head = (t, step, right = "", back = "back", of = 4) =>
    `<header class="${right ? "mid" : ""}">${step ? `<i class="sp" style="--p:${stepWas}%;--w:${(step / of) * 100}%"></i>` : ""}<button class="rb" data-a="${back}" aria-label="Volver">${I("arrow_back_ios_new", 28)}</button><h1 tabindex="-1">${t}${step ? `<small>Paso ${step} de ${of}</small>` : ""}</h1>${right}</header>`;
  const FV = {};
  const favK = (x) =>
    x.t == "p"
      ? `p:${x.from}:${x.k}`
      : x.t == "d"
        ? "d:" + x.k
        : x.t == "v"
          ? ["v", x.a, x.b, x.d, x.f.h, x.f.al].join(":")
          : "r:" +
            x.kind +
            ":" +
            (x.kind == "mu"
              ? x.tr.map((t) => t.a + t.b + t.d).join("/")
              : x.from + x.dest + x.go + (x.kind == "rt" ? x.back : ""));
  const isF = (k) => S.fav.some((x) => favK(x) == k);
  const heart = (x, cls, name, z = 26, txt) => {
    const k = favK(x),
      on = isF(k);
    FV[k] = x;
    return `<button class="${cls}" data-like="${k}" aria-pressed="${on}" ${txt ? "" : `aria-label="Guardar ${name} en favoritos"`}>${I(on ? "favorite-fill" : "favorite", z)}${txt ? txt[+on] : ""}</button>`;
  };
  const flightF = (f, l) => {
    if (S.promo) return { t: "p", k: S.promo, from: S.from };
    const x = LI(l);
    return {
      t: "v",
      a: x.a,
      b: x.b,
      d: x.d,
      n: l == "ida" ? "Vuelo de ida" : l == "vuelta" ? "Vuelo de vuelta" : "Vuelo del " + x.n.toLowerCase(),
      f: { ...f, no: +num(f).split(" ")[1] },
    };
  };
  const tripF = () => ({
    t: "r",
    kind: S.kind,
    from: S.from,
    dest: S.dest,
    go: S.go,
    back: S.kind == "rt" ? S.back : "",
    tr: S.kind == "mu" ? S.tr.map((t) => ({ ...t })) : null,
    pax: S.pax,
  });
  const saveT = () =>
    `<div style="padding:0 16px 10px">${heart(tripF(), "svt", "", 24, ["Guardar este viaje", "Viaje guardado"])}</div>`;
  const cta = (t, i, a) => `<div class="cta"><button class="btn" data-a="${a}"><span>${t}</span>${I(i)}</button></div>`;
  const menu = (on = 0) =>
    `<nav aria-label="Principal">${[
      ["search", "Búsqueda", "home"],
      ["connecting_airports", "Promos", "promos"],
      ["favorite", "Favoritos", "favs"],
      ["help", "Ayuda", "chat"],
      ["account_circle", "Mi cuenta", "acc"],
    ]
      .map(
        (x, i) =>
          `<button data-a="${x[2]}" ${i == on ? 'aria-current="page"' : ""}>${I(x[0], 32)}${x[1]}${i == 2 && S.fav.length ? `<i class="bdg" aria-hidden="true">${S.fav.length}</i><span class="sr">${S.fav.length} guardados</span>` : i == 4 && openN() ? `<i class="bdg" aria-hidden="true">${openN()}</i><span class="sr">check-in abierto</span>` : ""}</button>`,
      )
      .join("")}</nav>`;
  const hb = () => `<button class="rb d" data-a="chat" aria-label="Preguntarle al asistente">${I("help", 30)}</button>`;
  const fab = (x = "") =>
    `<div class="fab">${x}<button data-a="chat" aria-label="Preguntarle al asistente">${I("help", 28)}</button></div>`;
  const legsUI = (cal) =>
    S.kind == "mu"
      ? `<div class="ms" role="group" aria-label="Tramos">${legs()
          .map((l) => {
            const x = LI(l),
              on = l == S.leg,
              ok = cal ? x.d : S.sel[l];
            return `<button data-leg="${l}" class="${on ? "on" : ""}" ${on ? 'aria-current="step"' : ""}><small>${x.n}${ok ? I("check", 16) : ""}</small><b>${route(l)}</b><span>${x.d ? fd(x.d).replace(/ \d+$/, "") : "Elegir fecha"}</span></button>`;
          })
          .join("")}</div>`
      : `<div class="legs ${S.kind == "ow" ? "one" : ""}"><div>IDA<button data-leg="ida" class="${!cal || S.leg == "ida" ? "on" : ""}">${fd(S.go)}</button></div>${S.kind == "ow" ? "" : `<i></i><div>VUELTA<button data-leg="vuelta" class="${!cal || S.leg == "vuelta" ? "on" : ""}">${fd(S.back)}</button></div>`}</div>`;
  const paxBox = () =>
    `<div class="f"><div class="lab">${I("account_box")}Pasajeros</div><div class="box"><button data-px="-1" aria-label="Quitar un pasajero">${I("remove", 28)}</button><output id="px" aria-live="polite">${S.pax}</output><button data-px="1" aria-label="Sumar un pasajero">${I("add", 28)}</button></div></div>`;
  // Multidestino: hasta 4 tramos. Cada tramo nuevo sale desde donde termina el anterior
  const mBox = (w, k, lab, bad) =>
    `<button class="box mb ${bad ? "bad" : ""}" id="b-${w}" data-pk="${w}" aria-label="${lab}: ${k ? DEST[k][0] : "sin elegir"}">${k ? `<img src="a/${flag(k)}.png" alt="">` : I(lab == "Origen" ? "flight_takeoff" : "flight_land")}<span class="v">${k ? DEST[k][0] : lab}</span></button>`;
  const multi = () => `<div class="mu">${S.tr
    .map((t, i) => {
      const e = S.err && S.err.i == i ? S.err.f : "";
      return `<section class="trm" data-i="${i}" aria-label="Tramo ${i + 1}"><div class="th2"><span class="nn">${i + 1}</span><h2>Tramo ${i + 1}</h2>${S.tr.length > 2 ? `<button data-rm="${i}" aria-label="Quitar el tramo ${i + 1}">${I("close_small", 28)}</button>` : ""}</div>
 <div class="ab">${mBox("a" + i, t.a, "Origen", e == "a")}<button class="sw" data-sw="${i}" aria-label="Invertir origen y destino del tramo ${i + 1}">${I("swap_horiz")}</button>${mBox("b" + i, t.b, "Destino", e == "b")}</div>
 <button class="box ${e == "d" ? "bad" : ""}" id="d-${i}" data-cal="m${i}" aria-label="Fecha del tramo ${i + 1}: ${t.d ? fd(t.d) : "sin elegir"}">${I("calendar_today")}<span class="v" style="margin-left:4px">${t.d ? fd(t.d) : "Seleccionar fecha"}</span></button>${e ? `<p class="er" role="alert">${{ a: "Falta elegir de dónde salís.", b: "Falta elegir a dónde vas.", d: "Falta elegir la fecha." }[e]}</p>` : ""}</section>`;
    })
    .join("")}
 ${S.tr.length < 4 ? `<button class="addt" data-a="addT">${I("add")}Agregar tramo</button>` : '<p class="fine" style="text-align:center;padding:4px 0 10px">Llegaste al máximo de 4 tramos.</p>'}</div>`;
  const run = () => {
    const n = picked().length;
    return n
      ? `<span>${n < legs().length ? "Total por ahora" : "Total"}${S.pax > 1 ? ", " + S.pax + " pasajeros" : ""}</span><b>${usd(total())}</b>`
      : `<span>Elegí un vuelo para continuar</span>`;
  };
  const pic = (k) => (PROMO.some((x) => x[0] == k) ? `d-${k}.jpg` : flag(k) + ".png");
  const ask = () =>
    `<div class="ask"><h1 tabindex="-1">¿Qué vuelo buscás hoy?</h1><button data-a="find" aria-label="Buscar un destino">${I("search", 32)}</button></div><fieldset class="rad"><legend class="sr">Tipo de viaje</legend>${[
      ["ow", "Ida"],
      ["rt", "Ida y Vuelta"],
      ["mu", "Multidestino"],
    ]
      .map(
        (x) =>
          `<label><input type="radio" name="kind" value="${x[0]}" ${S.kind == x[0] ? "checked" : ""}>${x[1]}</label>`,
      )
      .join("")}</fieldset>`;
  const ctry = () =>
    `<button class="ctry" data-a="country" aria-label="País: ${LAND[S.country][0]}. Cambiar"><img src="a/f-${S.country}.png" alt="">${I("keyboard_arrow_down")}</button>`;
  const top0 = (t = "") =>
    `<header><svg width="58" height="31" role="img" aria-label="Vuelos Globales"><use href="#mk"/></svg>${t ? `<h1 class="ht" tabindex="-1">${t}</h1>` : ""}${ctry()}</header>`;
  const pickBox = (w, k) =>
    `<button class="box" id="b-${w}" data-pk="${w}" aria-label="${w == "from" ? "Origen" : "Destino"}: ${DEST[k][0]}, ${DEST[k][2]}. Cambiar"><img src="a/${flag(k)}.png" alt=""><span class="v">${DEST[k][0]}, ${DEST[k][2]}</span>${I("keyboard_arrow_down", 28)}</button>`;
  const sel = (id, opts, cur, img, cls = "") =>
    `<div class="box ${cls}">${img ? `<img src="a/${img}.png" alt="">` : ""}<select id="${id}">${opts.map((o) => `<option ${o == cur ? "selected" : ""}>${o}</option>`).join("")}</select>${I("keyboard_arrow_down", 28)}</div>`;
  function sheet(f, leg) {
    const d = leg != "vuelta",
      { a, b, d: date } = LI(leg);
    return `<div class="dt"><div class="k">${I(d ? "flight_takeoff" : "flight_land", 16)}${a} a ${b}<em>${usd(f.p)}</em></div><p class="w">${fd(date)} &nbsp; ${f.h} hs</p><p>${AIR[f.al]}</p><p>Vuelo N°: ${num(f)} / Clase Económica</p><p>${DEST[a][1]}</p><div class="h">${f.pro ? '<span class="chip">Promo</span>' : ""}<span style="margin-left:auto"></span>${logo(f.al)}</div>
 <h2>${f.ref && !f.chg ? "Vuelo Flexible" : "Condiciones de la tarifa"}</h2><p class="li">${I(f.ref ? "check" : "close_small")}${ref(f)}</p><p class="li">${I("check")}${chg(f)}</p>
 <h2>Duración de vuelo</h2><p class="li">${I("flight_takeoff")}${durT(f.dur)}, ${stop(f)
   .toLowerCase()
   .replace(f.via.toLowerCase() || "~", f.via)}</p><p class="li">${I("acute")}Horario en hora local de cada país.</p>
 <h2>${I("luggage")}Equipaje</h2><p>Incluye una mochila o cartera.</p><p>Debe entrar debajo del asiento delantero.</p>
 <h2>${I("work")}Equipaje de mano</h2><p>${f.bag ? "Incluye equipaje de mano" + (f.bag == 2 ? " y una valija de 23 kg." : ".") : "No incluye equipaje de mano."}</p>
 <h2>${I("error")}Más detalles sobre el vuelo</h2><p style="padding-right:64px">Los impuestos ya están incluidos en el precio. La devolución se calcula sobre la tarifa.</p></div>`;
  }

  const BAG1 = `<g><path d="M187 206v-24h22v24" stroke-width="5"/><path d="M187 206v-24h22v24" stroke="#fff" stroke-width="2"/><rect x="176" y="204" width="44" height="70" rx="7" fill="#b98ff8" stroke="#6200ee"/><path d="M191 205v68M205 205v68" stroke="#35007f" stroke-width="4"/><circle cx="185" cy="278" r="5" fill="#35007f"/><circle cx="211" cy="278" r="5" fill="#35007f"/></g>`,
    BAG2 = `<g><path d="M233 218v-26h18v26" stroke-width="5"/><path d="M233 218v-26h18v26" stroke="#fff" stroke-width="2"/><rect x="224" y="216" width="38" height="58" rx="7" fill="#6200ee"/><path d="M224 234h38M224 254h38" stroke="#b98ff8"/><circle cx="231" cy="278" r="5" fill="#35007f"/><circle cx="255" cy="278" r="5" fill="#35007f"/></g>`,
    HIM = `<g class="bod">
<g class="armL"><path d="M129 137 101 121 96 86" stroke-width="19"/><path d="M129 137 101 121 96 86" stroke="#8132f1" stroke-width="15"/><path d="M107 127 100 112" stroke="#5a14c4"/>
 <g transform="rotate(-14 92 58)"><rect x="60" y="26" width="64" height="34" rx="4" fill="#fff"/><path d="M60 35v-5a4 4 0 0 1 4-4h56a4 4 0 0 1 4 4v5z" fill="#6200ee"/><path d="M106 36v23" stroke-dasharray="2 4"/><path d="M66 43h18M66 50h12" stroke="#9654f4" stroke-width="3"/><path d="m88 52 5-6 9-3-6 7-2 5-2-3z" fill="#6200ee" stroke="none"/><path d="M111 43h7M111 48h7M111 53h7"/></g>
 <path d="M88 77c-3-8 0-15 7-16 8-1 11 5 9 14l-3 10H91z" fill="#fff"/><path d="M90 67c4-3 9-3 13-1M91 73c4-2 7-2 11 0"/></g>
<path d="M139 268l-2-34M165 268l3-34" stroke-width="17"/><path d="M139 268l-2-34M165 268l3-34" stroke="#fff" stroke-width="13"/>
<path d="M127 283c-1-8 3-12 9-14h10v14zM156 283v-14h10c7 2 13 6 14 14z" fill="#6200ee"/><path d="M128 280h18M156 280h23" stroke="#fff"/>
<path d="M130 194h45l5 50h-23l-5-30-5 30h-23z" fill="#35007f"/><path d="M170 202l4 36" stroke="#9654f4"/>
<path d="M176 136 190 158 197 184" stroke-width="19"/><path d="M176 136 190 158 197 184" stroke="#8132f1" stroke-width="15"/><path d="M190 180c6-4 14-2 15 4s-3 9-8 9-9-6-7-13z" fill="#fff"/>
<path d="M124 134c4-9 16-12 28-12s24 3 28 12c1 8-3 14-4 22l2 40h-51l2-40c-1-8-6-14-5-22z" fill="#8132f1"/><path d="M130 160c8 14 22 24 46 26v10h-48z" fill="#9654f4" stroke="none"/><path d="M137 176c8 6 18 9 28 9M129 156c-1-6-3-10-3-14M176 156c0-6 2-9 3-13"/>
<path d="M143 112h18v11c-4 7-14 7-18 0z" fill="#fff"/>
<g class="hd h1"><path d="M132 88c-6-1-8 4-6 9s6 7 9 5z" fill="#fff"/><path d="M133 78c0-14 9-20 20-20s20 7 20 21c0 16-3 37-19 37-15 0-21-17-21-38z" fill="#fff"/><path d="M131 88c-3-22 6-36 23-36 14 0 22 8 21 22-5-1-9-4-11-8-7 6-17 8-27 7-1 6-2 11-6 15z" fill="#35007f"/><path d="M139 63c9 3 24 3 34-2" stroke="#b98ff8" stroke-width="3"/><path d="M142 82c3-3 7-3 9 0M160 82c3-3 6-3 8 0"/><path d="M143 90c2-3 6-3 8 0M160 90c2-3 6-3 7 0" stroke-width="2.500"/><path d="M156 90l2 7h-4"/><path d="M145 101c6 2 14 2 19-1 0 8-4 11-9 11s-10-4-10-10z" fill="#35007f"/><path d="M147 102.500c5 1 11 1 15-.7l-1 3c-4 1-9 1-13 .3z" fill="#fff" stroke="none"/><path d="M137 98h4M167 97h3" stroke="#ceb0fa" stroke-width="4"/></g>
</g>`,
    HER = `<g class="bod">
<path class="hair" d="M274 74c-12 14-15 42-20 62 12 7 24 4 30-2h22c8 6 20 6 28 0-8-20-6-48-20-62z" fill="#35007f"/>
<g class="armR"><path d="M313 146 341 131 347 97" stroke-width="16"/><path d="M313 146 341 131 347 97" stroke="#fff" stroke-width="12"/><path d="M313 146l12-7" stroke-width="20"/><path d="M313 146l12-7" stroke="#fff" stroke-width="16"/>
 <g transform="rotate(12 348 66)"><rect x="318" y="36" width="64" height="34" rx="4" fill="#fff"/><path d="M318 45v-5a4 4 0 0 1 4-4h56a4 4 0 0 1 4 4v5z" fill="#6200ee"/><path d="M364 46v23" stroke-dasharray="2 4"/><path d="M324 53h18M324 60h12" stroke="#9654f4" stroke-width="3"/><path d="m346 62 5-6 9-3-6 7-2 5-2-3z" fill="#6200ee" stroke="none"/><path d="M369 53h7M369 58h7M369 63h7"/></g>
 <path d="M340 88c-3-8 0-14 7-15 7 0 10 6 8 14l-3 9h-9z" fill="#fff"/><path d="M341 78c4-3 9-3 13-1M342 84c4-2 7-2 11 0"/></g>
<path d="M283 270l-1-32M305 270l1-32" stroke-width="15"/><path d="M283 270l-1-32M305 270l1-32" stroke="#fff" stroke-width="11"/>
<path d="M270 283c0-8 4-11 9-13h10v13zM299 283v-13h10c6 2 11 5 12 13z" fill="#8132f1"/><path d="M271 280h18M299 280h21" stroke="#fff"/>
<path d="M273 192h43c6 18 12 36 14 54-22 6-50 6-72 0 3-18 9-36 15-54z" fill="#8132f1"/><path d="M285 200c-3 16-7 32-9 47M302 200c3 16 6 32 8 47" stroke="#5a14c4"/><path d="M272 194h45" stroke="#35007f" stroke-width="5"/>
<path d="M276 146 258 168 244 192" stroke-width="16"/><path d="M276 146 258 168 244 192" stroke="#fff" stroke-width="12"/><path d="M276 146l-9 11" stroke-width="20"/><path d="M276 146l-9 11" stroke="#fff" stroke-width="16"/><path d="M250 187c-6-4-13-1-14 5s4 9 9 8 8-6 5-13z" fill="#fff"/>
<path d="M268 145c4-9 15-12 26-12s23 3 27 12c0 8-3 13-4 20v28h-44v-28c-1-7-5-12-5-20z" fill="#fff"/><path d="M273 160h44M273 171h44M273 182h44" stroke="#9654f4" stroke-width="4" stroke-linecap="butt"/><path d="M272 158c-1-5-3-8-3-12M317 158c1-5 3-8 3-12"/>
<path d="M286 122h17v11c-4 7-13 7-17 0z" fill="#fff"/>
<g class="hd h2"><path d="M276 88c0-13 8-20 19-20s19 7 19 20c0 17-6 37-19 37s-19-20-19-37z" fill="#fff"/><path d="M274 98c-4-24 4-38 21-38s25 14 21 38c-6-6-9-13-10-20-8 8-19 10-26 10-1 4-3 7-6 10z" fill="#35007f"/><path d="M283 91c3-3 6-3 8 0M300 91c3-3 6-3 8 0"/><path d="M283 99c2-3 6-3 8 0M300 99c2-3 6-3 8 0" stroke-width="2.500"/><path d="m282 98-3-2M309 98l3-2"/><path d="M296 99l2 6h-4"/><path d="M286 110c6 2 13 2 18 0 0 7-4 10-9 10s-9-4-9-10z" fill="#35007f"/><path d="M288 111.300c5 1 10 1 14 0l-1 2.700c-4 1-8 1-12 0z" fill="#fff" stroke="none"/><path d="M279 107h4M307 107h4" stroke="#ceb0fa" stroke-width="4"/><circle cx="276" cy="110" r="2.500" fill="#71f1c6"/><circle cx="315" cy="110" r="2.500" fill="#71f1c6"/></g>
</g>`;
  const DUO = `<svg class="duo" viewBox="0 0 430 300" xmlns="http://www.w3.org/2000/svg" stroke="#35007f" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" fill="none"><path d="M74 283C50 176 118 62 214 60c108-2 176 104 146 223z" fill="#8eeacd" stroke="none"/><path d="M30 283h370"/>${BAG1}${BAG2}${HIM}${HER}</svg>`;
  // Escena final: la pareja con sus pasajes, el celular muestra la ruta comprada
  const conf = [
    [40, 60, "#71f1c6"],
    [92, 24, "#6200ee"],
    [150, 52, "#fff"],
    [286, 40, "#6200ee"],
    [338, 70, "#71f1c6"],
    [392, 30, "#fff"],
    [18, 130, "#9654f4"],
    [412, 120, "#9654f4"],
    [128, 96, "#71f1c6"],
    [312, 104, "#fff"],
  ];
  const stops = () => {
    const c = [];
    if (S.kind == "mu")
      S.tr.forEach((t) => {
        if (c[c.length - 1] != t.a) c.push(t.a);
        c.push(t.b);
      });
    else c.push(S.from, S.dest);
    const R = c.length < 3 ? [c] : c.length < 4 ? [c] : [c.slice(0, 3), c.slice(3)],
      z = c.length < 3 ? 17 : 11.5;
    return R.map(
      (x, i) =>
        `<text x="218" y="${(R.length > 1 ? 181 : 188) + i * 13}" text-anchor="middle" font-family="Inter,sans-serif" font-weight="800" font-size="${z}" fill="#fff" stroke="none">${x.join(" · ")}</text>`,
    ).join("");
  };
  const TRIP =
    () => `<svg class="duo fin" viewBox="0 0 430 372" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Un hombre y una mujer celebran con sus pasajes en la mano" stroke="#35007f" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" fill="none">
<path d="M44 353C10 226 96 96 218 94c130-2 204 124 170 259z" fill="#8eeacd" stroke="none"/><path d="M14 353h402"/>
${conf.map((c, i) => `<g class="cf" style="animation-delay:-${(i * 0.37).toFixed(2)}s"><rect x="${c[0]}" y="${c[1]}" width="${i % 3 ? 7 : 11}" height="${i % 3 ? 7 : 5}" rx="${i % 3 == 1 ? 3.5 : 1}" fill="${c[2]}" stroke="none" transform="rotate(${i * 31} ${c[0]} ${c[1]})"/></g>`).join("")}
<g class="pln"><g transform="translate(150 6) scale(.68)">${PLANE}</g></g>
<rect x="156" y="104" width="124" height="246" rx="18" fill="#35007f"/><rect x="163" y="112" width="110" height="230" rx="12" fill="#fff" stroke="none"/><path d="M163 124a12 12 0 0 1 12-12h86a12 12 0 0 1 12 12v74H163z" fill="#8132f1" stroke="none"/><path d="M198 110h40c-2 9-8 12-20 12s-18-3-20-12z" fill="#35007f" stroke="none"/>
<g class="pop"><circle cx="218" cy="150" r="19" fill="#71f1c6"/><path d="m208 150 8 8 13-15" stroke-width="4"/></g>
${stops()}
<rect x="172" y="208" width="92" height="22" rx="5" fill="#efe6fd" stroke="none"/><path d="M180 219h46" stroke="#9654f4" stroke-width="4"/><rect x="172" y="238" width="92" height="22" rx="5" fill="#efe6fd" stroke="none"/><path d="M180 249h60" stroke="#9654f4" stroke-width="4"/>
<g transform="translate(-36 70)">${BAG1}${HIM}</g><g transform="translate(28 70)">${BAG2}${HER}</g></svg>`;
  // Promos ficticias: destino, días hasta la ida, noches, vuelo base (posición en la lista), descuento, días para comprar
  const PROMO = [
    ["MAD", 46, 14, 1, 0.4, 9],
    ["GIG", 30, 7, 1, 0.35, 5],
    ["FCO", 62, 12, 2, 0.45, 12],
    ["CDG", 75, 10, 1, 0.35, 14],
    ["JFK", 54, 9, 2, 0.4, 7],
    ["CUN", 38, 8, 2, 0.45, 6],
    ["BCN", 88, 15, 0, 0.2, 16],
    ["LHR", 100, 11, 1, 0.42, 20],
  ];
  const plus = (n) => {
    const x = new Date();
    return iso(x.getFullYear(), x.getMonth(), x.getDate() + n);
  };
  function deal(k) {
    const c = PROMO.find((x) => x[0] == k),
      o = S.dest;
    S.dest = k;
    const a = gen("ida")[c[3]],
      b = gen("vuelta")[c[3]];
    S.dest = o;
    const was = a.p + b.p,
      h = Math.round((was * (1 - c[4])) / 20) * 10;
    return {
      k,
      go: plus(c[1]),
      back: plus(c[1] + c[2]),
      n: c[2],
      till: plus(c[5]),
      was,
      now: h * 2,
      off: Math.round((1 - (h * 2) / was) * 100),
      ida: { ...a, id: "ip", p: h, pro: 1 },
      vuelta: { ...b, id: "vp", p: h, pro: 1, al: a.al },
    };
  }
  const EU = ["MAD", "FCO", "CDG", "BCN", "LHR"];
  const FIL = {
    todas: ["Todas", () => 1],
    precio: ["Menor precio", () => 1],
    directo: ["Directas", (d) => !d.ida.via],
    valija: ["Con valija", (d) => d.ida.bag == 2],
    flex: ["Con devolución", (d) => d.ida.ref],
    europa: ["Europa", (d) => EU.includes(d.k)],
    america: ["América", (d) => !EU.includes(d.k)],
  };
  const deals = () => {
    const L = PROMO.map((x) => x[0])
      .filter((k) => DEST[k][3] != DEST[S.from][3])
      .map(deal);
    return L.sort((a, b) => (S.chip == "precio" ? a.now - b.now : 0));
  };
  // Buscador de promos: ciudad, país, aeropuerto, mes, continente o aerolínea. Tolera errores de tipeo
  const ALIAS = {
    JFK: "new york nyc eeuu usa",
    MIA: "eeuu usa",
    LHR: "london inglaterra",
    GIG: "rio",
    FCO: "rome",
    MXP: "milan",
    CDG: "paris",
    FRA: "frankfurt",
    LIS: "lisbon",
    GRU: "sao paulo",
    MEX: "cdmx",
  };
  const hay = (t, q) =>
    norm(t)
      .split(/[\s,-]+/)
      .some((w, i, a) => a.slice(i).join(" ").startsWith(q));
  const place2 = (k, q) => hay(DEST[k].slice(0, 3).join(" ") + " " + k + " " + (ALIAS[k] || ""), q);
  const isP = (d, q) =>
    place2(d.k, q) ||
    hay((EU.includes(d.k) ? "europa" : "america") + " " + AIR[d.ida.al] + " " + MES[P(d.go).getMonth()], q);
  const lev = (a, b) => {
    let p = [...Array(b.length + 1).keys()];
    for (let i = 1; i <= a.length; i++) {
      const c = [i];
      for (let j = 1; j <= b.length; j++) c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] != b[j - 1]));
      p = c;
    }
    return p[b.length];
  };
  function guess(q) {
    if (q.length < 4) return "";
    let best = "",
      m = q.length > 6 ? 3 : 2;
    for (const w of [
      ...Object.keys(DEST)
        .filter((k) => k != S.from)
        .flatMap((k) => [DEST[k][0], DEST[k][2]]),
      ...MES,
    ]) {
      const n = lev(q, norm(w));
      if (n < m) {
        m = n;
        best = w;
      }
    }
    return best;
  }
  const oferta = (d, min) =>
    `<article class="of"><div class="im"><img src="a/d-${d.k}.jpg" alt="${DEST[d.k][0]}"><span class="off">-${d.off}%</span>${d.now == min ? '<span class="best">Mejor precio</span>' : ""}${heart({ t: "p", k: d.k, from: S.from }, "lk", "la promo a " + DEST[d.k][0], 28)}</div><div class="bd"><h3>${DEST[d.k][0]}, ${DEST[d.k][2]}</h3>${facts(d)}<div class="pz"><div><s><span class="sr">Antes </span>${usd(d.was)}</s><strong>${usd(d.now)}</strong>por persona, ida y vuelta, con impuestos</div><div class="cu">12 cuotas de<br>${usd(Math.round(d.now / 12))}</div></div><p class="till">Comprá hasta el ${short(d.till)}</p><button class="btn" data-deal="${d.k}"><span>COMPRAR<span class="sr"> ${DEST[d.k][0]}</span></span>${I("arrow_forward_ios")}</button></div></article>`;
  function plist() {
    const A = deals(),
      min = Math.min(...A.map((d) => d.now)),
      cards = (L) => L.map((d) => oferta(d, min)).join(""),
      fine =
        '<p class="fine">Prototipo: precios, fechas y descuentos ficticios. Los logos pertenecen a cada aerolínea.</p>',
      raw = S.pq.trim();
    let q = norm(raw),
      note = "";
    const known = (x) => Object.keys(DEST).filter((k) => k != S.from && place2(k, x)),
      ok = (x) => A.some((d) => isP(d, x)) || known(x).length;
    if (q && !ok(q)) {
      const g = guess(q);
      if (g) {
        q = norm(g);
        note = `<p style="margin:12px 0 0;font-size:16px;line-height:24px">Mostrando resultados para <b>${g}</b>.</p>`;
      }
    }
    const H = (n, t = "") => `<h2>${n} ${n == 1 ? "vuelo" : "vuelos"} en promo ${t || "desde " + DEST[S.from][0]}</h2>`,
      hit = q ? A.filter((d) => isP(d, q)) : A,
      L = hit.filter(FIL[S.chip][1]);
    if (L.length) return note + H(L.length, q ? "para tu búsqueda" : "") + cards(L) + fine;
    if (hit.length)
      return (
        note +
        `<div class="nop" style="margin-top:14px"><h3>Hay promo, pero no con ese filtro</h3>Encontré ${hit.map((d) => DEST[d.k][0]).join(", ")}, aunque no cumple con “${FIL[S.chip][0]}”.<button class="btn" data-chip="todas"><span>QUITAR FILTRO</span>${I("close_small")}</button></div>` +
        fine
      );
    if (!q)
      return (
        `<div class="nop" style="margin-top:14px">No hay promos con ese filtro desde ${DEST[S.from][0]}.</div>` + fine
      );
    const k = known(q)[0];
    if (!k)
      return (
        `<div class="nop" style="margin-top:14px"><h3>No encontramos “${esc(raw)}”</h3>Probá con una ciudad, un país, un mes o una aerolínea. Mientras tanto, estas son las promos disponibles.</div>` +
        cards(A) +
        fine
      );
    const o = S.dest;
    S.dest = k;
    const reg = Math.min(...gen("ida").map((f) => f.p)) + Math.min(...gen("vuelta").map((f) => f.p));
    S.dest = o;
    const near = [...A].sort((x, y) => km(k, x.k) - km(k, y.k)).slice(0, 3);
    return (
      note +
      `<div class="nop" style="margin-top:14px"><h3><img src="a/${flag(k)}.png" alt="">Sin promo a ${DEST[k][0]} por ahora</h3>Igual podés viajar con tarifa regular desde <b>${usd(reg)}</b> por persona, ida y vuelta.<button class="btn" data-dest="${k}"><span>VER VUELOS</span>${I("arrow_forward_ios")}</button></div><h2>Promos cerca de ${DEST[k][0]}</h2>` +
      cards(near) +
      fine
    );
  }
  const span = (d) => {
    const f = (x) => {
      const y = P(x);
      return DIA[y.getDay()] + " " + y.getDate() + " " + MES[y.getMonth()].slice(0, 3).toLowerCase();
    };
    return f(d.go) + " al " + f(d.back) + " " + P(d.back).getFullYear();
  };
  const short = (x) => {
    const y = P(x);
    return y.getDate() + " de " + MES[y.getMonth()].toLowerCase();
  };
  const facts = (d) =>
    `<p class="al">${logo(d.ida.al, "", 1)}<span>${AIR[d.ida.al]}</span></p><p class="ic">${I("calendar_today")}${span(d)}, ${d.n} noches</p><p class="ic">${I("flight_takeoff")}${stop(d.ida)}, ${durT(d.ida.dur)}</p><p class="ic">${I("luggage")}${bagT(d.ida)}</p><p class="ic">${I(d.ida.ref ? "check" : "close_small")}${d.ida.ref ? "Si cancelás, te devuelven el " + d.ida.ref + "%" : "No permite devolución"}</p>`;
  const V = {
    home: () => [
      top0(),
      S.kind == "mu"
        ? ask() + multi() + paxBox() + saveT()
        : ask() +
          `<div class="f"><div class="lab">${I("flight_takeoff")}Origen</div>${pickBox("from", S.from)}</div><div class="f"><div class="lab">${I("flight_land")}Destino</div>${pickBox("to", S.dest)}</div>
 ${paxBox()}
 <div class="dates ${S.kind == "ow" ? "one" : ""}">${[
   ["ida", "Fecha de ida", S.go],
   ["vuelta", "Fecha de vuelta", S.back],
 ]
   .filter((x) => S.kind != "ow" || x[0] == "ida")
   .map(
     (x) =>
       `<div><div class="lab">${I("calendar_today")}${x[1]}</div><button class="box" data-cal="${x[0]}" aria-label="${x[1]}: ${x[2] ? fd(x[2]) : "sin elegir"}">${x[2] ? fd(x[2]).replace(/ \d+$/, "") : "Seleccionar fecha"}</button></div>`,
   )
   .join("")}</div>${saveT()}`,
      `<div style="padding:8px 16px 12px"><button class="btn" data-a="search"><span>BUSCAR VUELOS</span>${I("arrow_forward_ios")}</button></div>` +
        menu(),
    ],
    cal() {
      const c = P(S.cal),
        y = c.getFullYear(),
        m = c.getMonth(),
        st = (new Date(y, m, 1).getDay() + 6) % 7,
        n = new Date(y, m + 1, 0).getDate(),
        t = today(),
        X = LI(S.leg),
        mi = S.leg[0] == "m" ? +S.leg[1] : 0,
        prev =
          S.leg[0] == "m"
            ? S.tr
                .slice(0, mi)
                .map((q) => q.d)
                .filter(Boolean)
                .pop()
            : "",
        off = (d) => d <= t || (S.leg == "vuelta" && S.go ? d <= S.go : prev ? d < prev : false),
        all =
          S.kind == "mu"
            ? S.tr
                .map((q) => q.d)
                .filter(Boolean)
                .sort()
            : [S.go, S.back].filter(Boolean),
        lo = all[0],
        hi = all[all.length - 1];
      let h = "";
      for (let i = 0; i < Math.ceil((st + n) / 7) * 7; i++) {
        const d = iso(y, m, i - st + 1),
          out = i < st || i >= st + n,
          cur = X.d,
          cl = [
            out ? "o" : "",
            d == t ? "now" : "",
            d > lo && d < hi ? "rg" : "",
            all.includes(d) ? "a" : "",
            d == cur ? "s" : "",
          ].join(" ");
        h += `<button class="${cl}" data-d="${d}" ${out || off(d) ? "disabled" : ""} aria-label="${fd(d)}" aria-pressed="${d == cur}">${P(d).getDate()}</button>`;
      }
      return [
        head(
          S.find
            ? "Fechas para " + DEST[S.dest][0]
            : S.leg[0] == "m"
              ? "Fecha del " + X.n.toLowerCase()
              : "Seleccionar Fecha",
        ),
        ask().replace("margin:38px", "") +
          legsUI(1) +
          `<div class="cal"><div class="mon"><button data-mo="-1" aria-label="Mes anterior" ${iso(y, m, 1) <= t ? "disabled" : ""}>${I("arrow_back_ios_new", 28)}</button><span aria-live="polite">${MES[m]} ${y}</span><button data-mo="1" aria-label="Mes siguiente">${I("arrow_forward_ios", 28)}</button></div><div class="wk">${["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"].map((x) => `<span>${x}</span>`).join("")}${h}</div><div class="two"><button data-a="clear">Borrar</button><button class="y" data-a="calok">Confirmar</button></div></div>`,
        "",
      ];
    },
    load: () => [
      head("Seleccionar vuelo", 1, `<span style="width:48px"></span>`, "cancel"),
      trip() +
        legsUI() +
        `<div class="ld" aria-hidden="true">${I("flight", 26)}</div><div class="msg"><span id="ls" role="status">${S.kind == "mu" ? `Buscando vuelos para tus ${S.tr.length} tramos…` : `Buscando vuelos a ${DEST[S.dest][0]}…`}</span><button class="lnk" data-a="cancel">Cancelar</button></div>${'<div class="c sk"></div>'.repeat(4)}`,
      "",
    ],
    list() {
      const L = list(),
        d = S.leg != "vuelta",
        { a, b, d: date, n } = LI(S.leg),
        nx = nextLeg(S.leg);
      return [
        head(
          "Seleccionar vuelo",
          1,
          `<span class="hr">${heart(tripF(), "rb d", "esta búsqueda", 28)}<button class="rb d ${S.sort || S.air || S.direct || S.bagf ? "fon" : ""}" data-a="filter" aria-label="Ordenar y filtrar${S.sort || S.air || S.direct || S.bagf ? ", con filtros aplicados" : ""}">${I("tune", 30)}</button></span>`,
        ),
        trip() +
          legsUI() +
          `${S.kind == "mu" ? `<h2 class="lt">${n}: ${DEST[a][0]} a ${DEST[b][0]}</h2>` : `<div class="bar ${d ? "" : "r"}"></div><p class="sr">Vuelos de ${S.leg}</p>`}` +
          (L.length ? '<p class="fine" style="padding:2px 16px 0">Precio final por persona, con impuestos.</p>' : "") +
          (L.length
            ? L.map(
                (f) =>
                  `<div class="c"><label for="${f.id}"><span class="sr">${AIR[f.al]}, ${f.h} horas, ${usd(f.p)}, ${stop(f)}, ${durT(f.dur)}</span></label><input type="radio" name="fl" id="${f.id}" value="${f.id}" ${S.sel[S.leg] == f.id ? "checked" : ""}>${f.pro ? '<span class="chip">Promo</span>' : ""}${logo(f.al, "jet")}${heart(flightF(f, S.leg), "phb", "el vuelo de las " + f.h, 18).replace("<svg", `<img src="a/${pic(S.leg == "vuelta" ? a : b)}" alt=""><svg`)}<b class="k" style="pointer-events:none">${I(d ? "flight_takeoff" : "flight_land", 16)}${a}<em>${AIR[f.al]}</em></b><span class="w" style="pointer-events:none">${fd(date)}<span>${f.h} hs</span></span><span class="ap" style="pointer-events:none">${DEST[a][1]}</span><span class="pr" style="pointer-events:none">${usd(f.p)}</span><span class="x" style="pointer-events:none">${f.via ? "1 escala" : "Directo"} · ${durT(f.dur)}</span><button class="go" data-det="${f.id}" aria-label="Ver detalle del vuelo de las ${f.h}">${I("arrow_forward_ios", 16)}</button></div>`,
              ).join("")
            : `<div class="msg"><span>No hay vuelos con esos filtros.</span><button class="lnk" data-a="nofil">Quitar filtros</button></div>`) +
          "",
        cta(
          nx == "vuelta" ? "VER PASAJES DE VUELTA" : nx ? "VER " + LI(nx).n.toUpperCase() : "DATOS DEL PASAJERO",
          nx == "vuelta" ? "flight_land" : nx ? "flight_takeoff" : "account_box",
          "leg",
        ).replace("<button", `<p class="run" id="run" role="status">${run()}</p><button`),
      ];
    },
    det() {
      const f = find(S.det),
        l = legOf(S.det),
        { a, n } = LI(l);
      return [
        head(l[0] == "m" ? "Detalle del " + n.toLowerCase() : "Detalle del vuelo de " + l),
        (a == "BUE"
          ? '<img src="a/photo.png" alt="Vista aérea de Buenos Aires" style="width:100%;display:block">'
          : `<div class="scn">${sky()}</div>`) +
          sheet(f, l) +
          '<div style="height:60px"></div>',
        cta("ELEGIR ESTE VUELO", "check", "pick") + fab(shareLike(f, l)),
      ];
    },
    pax() {
      const p = (S.people[S.pi] ||= {}),
        n = S.pax > 1 ? ` ${S.pi + 1} DE ${S.pax}` : "",
        T = (k, l, ph = "Como figura en el documento") =>
          `<div class="f"><label for="${k}">${l}</label><input class="in" id="${k}" data-k="${k}" placeholder="${ph}" autocomplete="off" value="${esc(p[k])}"></div>`;
      return [
        head("Completar los datos", 2, hb()),
        `<div class="fm"><h2 class="t">${I("account_box", 27)}DATOS DEL PASAJERO${n}</h2>${S.pi ? "" : `<label class="tg">Agregar los datos del usuario registrado<input type="checkbox" role="switch" id="reg" ${p.reg ? "checked" : ""}></label>`}${T("n", "Nombres")}${T("a", "Apellido")}<div class="f"><label for="as">¿Necesitás asistencia?</label>${sel("as", ["No", "Silla de ruedas", "Otra asistencia"], p.as, "", "n")}</div><div class="f"><label for="pa">País de residencia</label>${sel("pa", lands, p.pa || LAND[S.country][0], "f-" + (landOf(p.pa) || S.country))}</div>
 <div class="f"><label for="doc">Tipo y número de documento</label><div class="pair">${sel("dt", ["DNI", "Pasaporte"], p.dt, "", "n").replace("<select", '<select aria-label="Tipo de documento"')}<input class="in" id="doc" data-k="doc" placeholder="Ingresá el número" autocomplete="off" value="${esc(p.doc)}"></div></div><div class="f"><label for="tel">Teléfono de contacto</label><div class="pair">${sel(
   "cc",
   Object.entries(LAND).map(([k, x]) => k.toUpperCase() + " (+" + x[1] + ")"),
   p.cc || S.country.toUpperCase() + " (+" + LAND[S.country][1] + ")",
   "",
   "n",
 ).replace(
   "<select",
   '<select aria-label="Código de país"',
 )}<input class="in" id="tel" data-k="tel" inputmode="tel" placeholder="Ingresá el número" autocomplete="off" value="${esc(p.tel)}"></div></div><p style="font-size:14px;line-height:20px;padding-bottom:8px">Revisá qué documento pide tu destino antes de viajar. Es un prototipo: usá datos inventados.</p></div>`,
        cta(
          S.pi < S.pax - 1 ? "SIGUIENTE PASAJERO" : "CONTINUAR A PAGAR",
          S.pi < S.pax - 1 ? "arrow_forward_ios" : "credit_card",
          "paxok",
        ),
      ];
    },
    method: () => [
      head("Seleccionar medio de pago", 3, hb()),
      `<div class="fm" style="padding-top:24px"><h2 class="t">${I("account_box", 27)}ELEGÍ TU MÉTODO DE PAGO</h2><button class="pm" data-pay="credito"><img src="a/pay-credit.png" alt="Mastercard, American Express, Visa">TARJETA DE CRÉDITO / PAGO EN CUOTAS</button><button class="pm" data-pay="debito"><img src="a/pay-debit.png" alt="Naranja, Diners, Visa">TARJETA DE DÉBITO</button>
 <form class="cp" id="cup"><label for="cu" style="font-size:16px;font-weight:700;line-height:33.6px">Ingresá el número del cupón</label><input class="in" id="cu" placeholder="XXX XXXX XXXXX XXX" autocomplete="off"><button class="lnk">Aplicar cupón</button><h2>${I("airplane_ticket")}Cupón de descuento</h2><p>Válido únicamente para usuarios premium</p><h2>${I("info")}Más información</h2><button type="button" class="lnk" data-a="terms">Ver las Normas y Condiciones</button></form></div>`,
      "",
    ],
    card() {
      const cr = S.pay == "credito";
      return [
        head("Datos de pago", 4, hb()),
        `<div class="fm" style="padding-top:20px"><div class="f"><label for="ci">País emisor de la tarjeta</label>${sel("ci", lands, LAND[S.ci][0], "f-" + S.ci)}</div><div class="f"><div class="lab">Tarjeta de ${cr ? "crédito" : "débito"}</div><div class="brs">${brands()
          .map(
            (b) =>
              `<button class="br" data-br="${b}" aria-pressed="${S.br == b}"><img src="a/b-${b}.png" alt="">${BR[b][0]}</button>`,
          )
          .join(
            "",
          )}</div></div><div class="f"><label for="bk">Banco emisor</label>${sel("bk", ["Seleccionar banco", ...banks()].slice(banks().length == 1 ? 1 : 0), S.bk, "", "n")}<p class="er" id="be" role="alert"></p></div>${cr ? `<div class="f"><label for="cq">Cantidad de cuotas</label>${sel("cq", [12, 6, 3].map((n) => `Cuotas ${n} (0 interés) de ${usd(Math.round(total() / n))}`).concat("1 pago"), S.cq, "", "n")}</div>` : ""}
 <div class="f"><label for="mo">Monto a pagar</label><input class="in mo" id="mo" readonly value="${total().toLocaleString("es-AR", { useGrouping: "always" })}"></div><div class="f"><label for="mc">Moneda de cargo</label><input class="in" id="mc" readonly value="USD"></div><div class="f"><label for="nu">Número de tarjeta</label><div class="box"><img src="a/b-${S.br}.png" alt="" style="width:40px;object-fit:contain;border-radius:4px"><span>${BR[S.br][1]}</span><span class="okg">${I("check", 20)}</span></div></div>
 <div class="f"><div class="lab">Fecha de vencimiento</div><div class="pair h">${sel("vm", MES, "Diciembre", "", "n").replace("<select", '<select aria-label="Mes"')}${sel("vy", ["2028", "2029", "2030"], "", "", "n").replace("<select", '<select aria-label="Año"')}</div></div>
 <label class="ck v"><input type="checkbox" checked>Consumidor Final</label><div class="sum"><b>${I("lock")}Pago protegido</b>Los datos de tu tarjeta viajan cifrados y se hace un solo cobro de ${usd(total())}.</div><div class="sum"><b>${I("info")}Antes de pagar</b>${(() => {
   const G = new Map();
   picked().forEach((f) => {
     const t = ref(f).replace(/^S/, "s").replace(/^N/, "n") + ". " + chg(f) + ".";
     G.set(t, [...(G.get(t) || []), LI(legOf(f.id)).n]);
   });
   return [...G]
     .map(
       ([t, n]) =>
         `<p>${
           n.length == 1
             ? n[0]
             : n.length == picked().length
               ? n.length == 2
                 ? "Los dos vuelos"
                 : "Los " + n.length + " vuelos"
               : n
                   .map((x, i) => (i ? x.toLowerCase() : x))
                   .join(", ")
                   .replace(/, ([^,]*)$/, " y $1")
         }: ${t}</p>`,
     )
     .join("");
 })()}</div>
 <label class="ck"><input type="checkbox" id="tc">ACEPTO TÉRMINOS Y CONDICIONES</label><button type="button" class="lnk" style="margin:-6px 0 8px 50px" data-a="terms">Leer las condiciones de mis vuelos</button><p class="er" id="te" role="alert"></p><p style="font-size:14px;line-height:20px;padding-bottom:8px">Pago simulado con una tarjeta de prueba. No se cobra nada y las cuotas son de ejemplo.</p></div>`,
        cta("PAGAR " + usd(total()), "credit_card", "pay"),
      ];
    },
    find: () => [
      head("Buscar destino"),
      `<div class="fnd"><h1 tabindex="-1">¿A dónde querés volar?</h1><form id="ff" class="sb" role="search"><label class="sr" for="fq">Ciudad, país o aeropuerto</label>${I("search", 28)}<input class="in" type="search" id="fq" placeholder="Ciudad, país o aeropuerto" autocomplete="off" enterkeyhint="search" value="${esc(S.q)}"><button type="button" id="fx" data-a="wipe" aria-label="Borrar la búsqueda" ${S.q ? "" : "hidden"}>${I("close_small", 28)}</button></form><div id="fr">${results()}</div></div>`,
      menu(),
    ],
    promos() {
      const A = deals();
      return [
        top0("Promos"),
        `<div class="hero" role="img" aria-label="Un hombre y una mujer con valijas levantan sus vouchers, listos para viajar">${cloud("cl", 120, 20, "11s", "-3s")}${cloud("cl", 80, 96, "8s", "-6s")}${DUO}</div><form class="ps" id="fp2" role="search"><div class="sb"><label class="sr" for="pp">Buscar promos por destino, mes o aerolínea</label>${I("search", 28)}<input class="in" type="search" id="pp" placeholder="Destino, mes o aerolínea" autocomplete="off" enterkeyhint="search" value="${esc(S.pq)}"><button type="button" id="px2" data-a="pwipe" aria-label="Borrar la búsqueda" ${S.pq ? "" : "hidden"}>${I("close_small", 28)}</button></div></form>
 <div class="th" role="group" aria-label="Destinos en promo">${A.map((d) => `<button data-th="${d.k}" aria-pressed="${norm(S.pq.trim()) == norm(DEST[d.k][0])}"><img src="a/d-${d.k}.jpg" alt="">${DEST[d.k][0]}<b>${usd(d.now).replace(" USD", "")}</b></button>`).join("")}</div>
 <div class="chips" role="group" aria-label="Filtrar promos">${Object.entries(FIL)
   .map(([k, x]) => `<button data-chip="${k}" aria-pressed="${S.chip == k}">${x[0]}</button>`)
   .join("")}</div><div class="pro" id="plist" aria-live="polite">${plist()}</div>`,
        menu(1),
      ];
    },
    pdet() {
      const d = deal(S.promo),
        n = S.pax,
        L = (f, t, a, b, x) =>
          `<div class="leg">${I(t == "Ida" ? "flight_takeoff" : "flight_land")}<div><b>${t}: ${fd(x)}</b><br>${AIR[f.al]}, ${num(f)}<br>${DEST[a][0]} (${a}) a ${DEST[b][0]} (${b})<br>${stop(f)}, ${durT(f.dur)}</div><em>${f.h} hs</em></div>`;
      return [
        head("Tu promo", 1, hb()),
        `<div class="big"><img src="a/d-${d.k}.jpg" alt="${DEST[d.k][0]}"><span class="off">-${d.off}%</span>${heart({ t: "p", k: d.k, from: S.from }, "lk", "la promo a " + DEST[d.k][0], 28)}</div><div class="fm" style="padding-top:16px"><h2 style="font-size:24px;line-height:30px">${DEST[d.k][0]}, ${DEST[d.k][2]}</h2><p>${d.n} noches. Comprá hasta el ${short(d.till)}.</p>${L(d.ida, "Ida", S.from, d.k, d.go)}${L(d.vuelta, "Vuelta", d.k, S.from, d.back)}
 <p class="ic" style="margin-top:12px">${I("luggage")}${bagT(d.ida)}</p><p class="ic">${I("check")}${chg(d.ida)}</p><p class="ic">${I(d.ida.ref ? "check" : "close_small")}${ref(d.ida)}</p>
 <div class="f" style="margin-top:14px"><div class="lab">${I("account_box")}Pasajeros</div><div class="box"><button data-px="-1" aria-label="Quitar un pasajero">${I("remove", 28)}</button><output id="px" aria-live="polite">${n}</output><button data-px="1" aria-label="Sumar un pasajero">${I("add", 28)}</button></div></div>
 <div class="tot"><span>Precio regular x ${n}</span><s>${usd(d.was * n)}</s></div><div class="tot"><span>Ahorrás</span><b>${usd((d.was - d.now) * n)}</b></div><div class="tot z"><span>Total con impuestos</span><span>${usd(d.now * n)}</span></div><div class="tot"><span>12 cuotas sin interés de</span><b>${usd(Math.round((d.now * n) / 12))}</b></div></div>`,
        cta("CONTINUAR", "account_box", "pgo"),
      ];
    },
    proc: () => [
      "",
      `<div class="proc">${sky()}<div role="status"><h1 tabindex="-1">Procesando la compra</h1><p>${S.kind == "mu" ? `Estamos confirmando tus ${S.tr.length} vuelos.` : `Estamos confirmando ${S.kind == "ow" ? "tu vuelo" : "tus vuelos"} a ${DEST[S.dest][0]}.`} No cierres esta pantalla.</p></div><div class="pb" aria-hidden="true"><i></i></div></div>`,
      "",
    ],
    favs() {
      const n = S.fav.length;
      return [
        top0("Favoritos"),
        n
          ? `<div class="chips" role="group" aria-label="Filtrar favoritos">${Object.entries(FT)
              .map(([k, t]) => {
                const c = k == "todo" ? n : S.fav.filter((x) => x.t == k).length;
                return `<button data-fc="${k}" aria-pressed="${S.fchip == k}">${t} ${c}</button>`;
              })
              .join(
                "",
              )}</div><div class="fvs">${favList()}<p class="fine">Se guardan en este dispositivo. Los precios pueden cambiar hasta que compres.</p></div>`
          : `<div class="emp"><span class="eh">${I("favorite-fill", 56)}</span><h2>Guardá lo que te guste</h2><p>Tocá el corazón en un vuelo, una promo, un destino o un viaje completo y lo encontrás acá.</p><button class="btn" data-a="promos"><span>VER PROMOS</span>${I("arrow_forward_ios")}</button><button class="lnk" data-a="home">Buscar vuelos</button></div>`,
        menu(2),
      ];
    },
    help() {
      const t = S.log.length;
      return [
        `<header class="hh"><button class="rb" data-a="back" aria-label="Volver">${I("arrow_back_ios_new", 28)}</button><span class="av">${I("flight", 26)}</span><h1 tabindex="-1">Ayuda<small>Asistente automático</small></h1>${t ? `<button class="rb d" data-a="reset" aria-label="Empezar una conversación nueva">${I("restart_alt", 28)}</button>` : '<span style="width:48px"></span>'}</header>`,
        `<div class="chat" id="log" role="log" aria-label="Conversación">${talk()}</div>`,
        `<form id="fa" class="snd"><label class="sr" for="qa">Tu pregunta</label><input class="in" id="qa" placeholder="Escribí tu pregunta" autocomplete="off" enterkeyhint="send"><button class="sbt" aria-label="Enviar" disabled>${I("send")}</button></form>`,
      ];
    },
    done: () => [
      head("Finalización de compra", 0, "", "home"),
      `<div class="done"><h1>¡Tu<br>compra fue<br>realizada<br>con éxito!<i>${I("check", 30)}</i></h1><div class="okw">${cloud("cl c1", 110, 6, "9s", "-3s")}${cloud("cl c2", 80, 70, "7s", "-5s")}${TRIP()}</div></div>`,
      `<div class="cta" style="background:var(--p100)">${ckNote()}<button class="btn" data-a="tix"><span>VER VOUCHERS DE VUELOS</span>${I("check")}</button></div>` +
        menu(),
    ],
    tix() {
      const t = tripBy(S.tid),
        l = S.tab,
        g = t.legs.find((x) => x.k == l),
        st = stage(t, l);
      return [
        head("Pasajes"),
        `${t.legs.length > 1 ? `<div class="tabs" role="tablist">${t.legs.map((x) => `<button role="tab" aria-selected="${x.k == l}" data-tab="${x.k}">${t.legs.length < 3 ? I(x.k == "vuelta" ? "flight_land" : "flight_takeoff") : ""}${legI(t, x.k).n}</button>`).join("")}</div>` : ""}<div class="vc"><span>${t.people.length > 1 ? "Pasajeros" : "Pasajero"}</span><span>Código de reserva</span><b>${t.people.map((p) => esc(p.n + " " + p.a)).join("<br>")}</b><b>${t.id}</b></div>` +
          withS(tq(t), () => sheet(g.f, l)) +
          '<div style="height:24px"></div>',
        (st == "open"
          ? cta(
              left(t, l).length ? "HACER CHECK-IN" : "VER TARJETA DE EMBARQUE",
              left(t, l).length ? "check" : "airplane_ticket",
              "x",
            )
              .replace('data-a="x"', `data-${left(t, l).length ? "ck" : "bp"}="${t.id}|${l}"`)
              .replace("</div>", '<button class="lnk dl" data-a="dl">Descargar pasajes</button></div>')
          : cta("DESCARGAR PASAJES", "download", "dl").replace(
              "<button",
              `${st == "wait" ? `<p class="run"><span>El check-in abre el ${opens(t, l)}</span></p>` : ""}<button`,
            )) +
          `<div class="fab" style="bottom:210px">${withS(tq(t), () => shareLike(g.f, l))}</div>` +
          menu(4),
      ];
    },
    acc() {
      const u = S.user,
        q = nextCk(),
        nx = q || nextLeg2(),
        n = trips().length,
        R = (ic, t, sub, a) =>
          `<button class="ar" data-a="${a}">${I(ic, 26)}<span><b>${t}</b>${sub ? `<small>${sub}</small>` : ""}</span>${I("arrow_forward_ios", 18)}</button>`;
      return [
        top0("Mi cuenta"),
        `<div class="ac"><button class="pfl" data-a="pd"><span class="ini" aria-hidden="true">${esc((u.n[0] || "") + (u.a[0] || ""))}</span><span><b>${esc(u.n + " " + u.a)}</b><small>${esc(u.mail)}</small></span><span class="ed">Editar</span></button>
 ${nx ? nextCard(nx) : ""}
 <h2>Viajes</h2><div class="gr">${R("airplane_ticket", "Pasajes y check-in", n + (n == 1 ? " viaje" : " viajes") + (q ? ", check-in abierto" : ""), "trips")}</div>
 <h2>Tus datos</h2><div class="gr">${R("account_box", "Datos personales", "Documento, contacto y asistencia", "pd")}${R("notifications", "Avisos", "Elegí qué querés recibir", "av")}</div>
 <h2>Preferencias</h2><div class="gr">${R("accessibility_new", "Accesibilidad", "Texto, contraste y movimiento", "ax")}${R("public", "País", LAND[S.country][0], "country")}</div>
 <h2>Legales y ayuda</h2><div class="gr">${R("undo", "Botón de arrepentimiento", "", "ar")}${R("gavel", "Políticas y condiciones", "", "lg")}${R("shield", "Privacidad y mis datos", "", "pv")}${R("help", "Ayuda", "", "chat")}</div>
 <button class="lnk dl" data-a="out">Cerrar sesión</button></div>`,
        menu(4),
      ];
    },
    trips() {
      const L = trips()
          .slice()
          .sort((a, b) => first(a) - first(b)),
        live = L.filter((t) => !t.cx && t.legs.some((x) => stage(t, x.k) != "past")),
        old2 = L.filter((t) => !live.includes(t));
      return [
        head("Pasajes y check-in"),
        `<div class="ac">${live.length ? '<h2 style="margin-top:8px">Próximos viajes</h2>' + live.map(tripCard).join("") : ""}${old2.length ? "<h2>Anteriores</h2>" + old2.map(tripCard).join("") : ""}<p class="fine">El check-in abre 48 horas antes de cada vuelo y cierra 1 hora antes. En la app final, los horarios los define cada aerolínea.</p></div>`,
        menu(4),
      ];
    },
    ck1() {
      const c = S.ck,
        t = tripBy(c.id),
        x = legI(t, c.k),
        L = left(t, c.k);
      return [
        head("Check-in", 1, hb(), "back", 3),
        `<div class="fm" style="padding-top:20px">${ckTop(t, c.k)}<h2 class="t">${I("account_box", 27)}¿Quiénes viajan?</h2>${t.people.map((p, i) => (L.includes(i) ? `<label class="ck v" style="margin-bottom:10px"><input type="checkbox" name="cp" value="${i}" ${c.sel.includes(i) ? "checked" : ""}>${esc(p.n + " " + p.a)}</label>` : `<p class="ic" style="padding:0 16px 10px">${I("check")}${esc(p.n + " " + p.a)}, asiento ${t.ci[c.k][i]}</p>`)).join("")}<div class="sum"><b>${I("luggage")}Tu equipaje</b>${bagT(x.f)}.</div><div class="sum"><b>${I("info")}Tené a mano</b>El documento con el que vas a viajar. Tiene que coincidir con el de la compra.</div></div>`,
        cta("ELEGIR ASIENTOS", "event_seat", "ck2"),
      ];
    },
    ck2() {
      const c = S.ck,
        t = tripBy(c.id);
      return [
        head("Check-in", 2, hb(), "back", 3),
        `<div class="fm" style="padding:20px 16px 24px"><h2 class="t">${I("event_seat", 27)}Elegí ${c.sel.length > 1 ? "los asientos" : "el asiento"}</h2><p style="margin-bottom:12px">Ya te sugerimos ${c.sel.length > 1 ? "lugares juntos" : "un lugar"}. Podés cambiarlo${c.sel.length > 1 ? "s" : ""} sin costo.</p>
 ${c.sel.length > 1 ? `<div class="chips" style="padding:0 0 12px" role="group" aria-label="Pasajero">${c.sel.map((i) => `<button data-cp="${i}" aria-pressed="${i == c.cur}">${esc(t.people[i].n)}: ${c.seats[i]}</button>`).join("")}</div>` : ""}
 <div class="chips" style="padding:0 0 14px" role="group" aria-label="Preferencia"><button data-a="win" aria-pressed="${"AF".includes(c.seats[c.cur].slice(-1))}">Ventana</button><button data-a="ais" aria-pressed="${"CD".includes(c.seats[c.cur].slice(-1))}">Pasillo</button></div>
 <div class="sm"><div class="sr2" aria-hidden="true"><b>A</b><b>B</b><b>C</b><i></i><b>D</b><b>E</b><b>F</b></div>${ROWS.map(
   (n) =>
     `<div class="sr2" role="group" aria-label="Fila ${n}">${"ABC DEF"
       .split("")
       .map((q) => {
         if (q == " ") return `<i>${n}</i>`;
         const k = n + q,
           me = Object.keys(c.seats).find((i) => c.seats[i] == k),
           tk = taken(t, c.k, k);
         return `<button data-st="${k}" class="${me != null ? (+me == c.cur ? "me" : "mt") : ""}" ${tk || (me != null && +me != c.cur) ? "disabled" : ""} aria-pressed="${me != null}" aria-label="${k}, ${"AF".includes(q) ? "ventana" : "CD".includes(q) ? "pasillo" : "medio"}${tk ? ", ocupado" : me != null ? ", " + t.people[me].n : ""}">${me != null ? esc(t.people[me].n[0]) : ""}</button>`;
       })
       .join("")}</div>`,
 ).join("")}</div>
 <p class="lgd"><span><i></i>Libre</span><span><i class="o"></i>Ocupado</span><span><i class="m"></i>Elegido</span></p></div>`,
        cta("REVISAR", "arrow_forward_ios", "ck3").replace(
          "<button",
          `<p class="run" role="status"><span>${c.sel.length > 1 ? "Asientos" : "Asiento"} ${c.sel.map((i) => c.seats[i]).join(", ")}</span><b>Sin costo</b></p><button`,
        ),
      ];
    },
    ck3() {
      const c = S.ck,
        t = tripBy(c.id);
      return [
        head("Check-in", 3, hb(), "back", 3),
        `<div class="fm" style="padding-top:20px">${ckTop(t, c.k)}<h2 class="t">${I("check", 27)}Revisá y confirmá</h2>${c.sel.map((i) => `<div class="rv"><span><b>${esc(t.people[i].n + " " + t.people[i].a)}</b>Asiento ${c.seats[i]}</span><button class="lnk" data-cp="${i}" data-to="ck2">Cambiar</button></div>`).join("")}<label class="ck" style="padding:14px 0"><input type="checkbox" id="hz">No llevo materiales peligrosos, como inflamables, explosivos o gas.</label><p class="er" id="he" role="alert"></p></div>`,
        cta("CONFIRMAR CHECK-IN", "check", "ckok"),
      ];
    },
    bp() {
      const t = tripBy(S.tid),
        k = S.bk1,
        x = legI(t, k),
        I2 = Object.keys(t.ci[k]).map(Number).sort(),
        i = I2.includes(S.px0) ? S.px0 : I2[0],
        p = t.people[i],
        seat = t.ci[k][i],
        dp = dep(t, k),
        bd = new Date(dp - 50 * 6e4),
        hh = (d) => pad(d.getHours()) + "." + pad(d.getMinutes());
      return [
        head("Tarjeta de embarque"),
        `<div class="bpw">${S.okc ? `<p class="okb" role="status"><i>${I("check", 22)}</i>Listo, ya hiciste el check-in.</p>` : ""}${I2.length > 1 ? `<div class="tabs" style="padding:0 0 12px" role="tablist">${I2.map((j) => `<button role="tab" aria-selected="${j == i}" data-bpx="${j}">${esc(t.people[j].n)}</button>`).join("")}</div>` : ""}
 <article class="bpc"><div class="bh"><span>${logo(x.f.al)}</span><b>${num(x.f)}</b></div><div class="bc"><span><b>${x.a}</b>${DEST[x.a][0]}</span>${I("flight", 30)}<span><b>${x.b}</b>${DEST[x.b][0]}</span></div>
 <dl class="bd2"><div class="w2"><dt>Pasajero</dt><dd>${esc(p.n + " " + p.a)}</dd></div><div><dt>Fecha</dt><dd>${sd(x.d)}</dd></div><div><dt>Salida</dt><dd>${x.f.h} hs</dd></div><div class="hi"><dt>Embarque</dt><dd>${hh(bd)} hs</dd></div><div class="hi"><dt>Asiento</dt><dd>${seat}</dd></div><div><dt>Puerta</dt><dd>A confirmar</dd></div><div><dt>Reserva</dt><dd>${t.id}</dd></div></dl>
 <div class="qr">${qr(t.id + k + i)}<p>Código de ejemplo, no sirve para embarcar</p></div></article><button class="lnk dl" data-a="seat1">Cambiar asiento</button></div>`,
        cta("GUARDAR TARJETA", "download", "keep") + menu(4),
      ];
    },
    pd() {
      const u = S.user,
        T = (k, l, x = "") =>
          `<div class="f"><label for="u-${k}">${l}</label><input class="in" id="u-${k}" ${x} placeholder="Completá este dato" value="${esc(u[k])}"></div>`;
      return [
        head("Datos personales"),
        `<div class="fm" style="padding-top:16px"><p class="fine" style="margin-bottom:10px">Con estos datos completamos tus compras. Es un prototipo: usá datos inventados.</p>${T("n", "Nombres")}${T("a", "Apellido")}<div class="f"><label for="u-doc">Tipo y número de documento</label><div class="pair">${sel("u-dt", ["DNI", "Pasaporte"], u.dt, "", "n").replace("<select", '<select aria-label="Tipo de documento"')}<input class="in" id="u-doc" placeholder="Número" value="${esc(u.doc)}"></div></div><div class="f"><label for="u-pa">País de residencia</label>${sel("u-pa", lands, u.pa, "", "n")}</div>${T("mail", "Correo electrónico", 'type="email" inputmode="email"')}${T("tel", "Teléfono de contacto", 'inputmode="tel"')}<div class="f"><label for="u-as">¿Necesitás asistencia para viajar?</label>${sel("u-as", ["No", "Silla de ruedas", "Otra asistencia"], u.as, "", "n")}</div></div>`,
        cta("GUARDAR CAMBIOS", "check", "save"),
      ];
    },
    av() {
      return [
        head("Avisos"),
        `<div class="fm" style="padding-top:20px">${tog("n1", "Check-in abierto", "Te avisamos cuando ya podés hacerlo.")}<div class="tg2"><span><b>Cambios en tu vuelo</b>Horario, puerta o cancelación. Siempre activo, porque afecta tu viaje.</span>${I("lock")}</div>${tog("n3", "Baja de precio en Favoritos", "Solo de lo que guardaste.")}${tog("n4", "Promos y novedades", "Como máximo, una por semana.")}<p class="fine" style="margin-top:14px">Las promos vienen apagadas: las activás solo si querés. En el prototipo no se envían avisos.</p></div>`,
        menu(4),
      ];
    },
    ax() {
      const z = S.pref.size;
      return [
        head("Accesibilidad"),
        `<div class="fm" style="padding-top:20px"><h2 class="t">Tamaño del texto</h2><div class="seg" role="group" aria-label="Tamaño del texto">${["Normal", "Grande", "Muy grande"].map((t, i) => `<button data-sz="${i}" aria-pressed="${z == i}" style="font-size:${[15, 17, 19][i]}px">${t}</button>`).join("")}</div>${tog("hc", "Contraste alto", "Textos y bordes más oscuros.")}${tog("rm", "Reducir movimiento", "Apaga las animaciones de toda la app.")}<button class="ar" style="margin-top:12px" data-a="pd">${I("account_box", 26)}<span><b>Asistencia para viajar</b><small>${S.user.as == "No" ? "Sin pedido de asistencia" : S.user.as}</small></span>${I("arrow_forward_ios", 18)}</button><div class="sum"><b>${I("info")}Nuestro compromiso</b><p>Diseñamos con el objetivo de cumplir las pautas WCAG 2.2, nivel AA.</p><p>Todavía falta la auditoría completa y la prueba con personas que usan lector de pantalla.</p></div></div>`,
        menu(4),
      ];
    },
    lg() {
      return [
        head("Políticas y condiciones"),
        `<div class="ac"><div class="gr">${Object.entries(DOC)
          .map(
            ([k, d]) =>
              `<button class="ar" data-doc="${k}">${I("description", 26)}<span><b>${d[0]}</b></span>${I("arrow_forward_ios", 18)}</button>`,
          )
          .join(
            "",
          )}</div><p class="fine" style="margin-top:14px">Resúmenes de ejemplo para el prototipo, con referencia a la normativa de Argentina. No reemplazan la revisión de un abogado.</p></div>`,
        menu(4),
      ];
    },
    doc() {
      const d = DOC[S.doc];
      return [
        head(d[0]),
        `<div class="fm" style="padding-top:20px"><div class="sum" style="margin-top:0"><b>${I("info")}En pocas palabras</b>${d[1]}</div>${d[2].map((x) => `<h2 class="dh">${x[0]}</h2><p>${x[1]}</p>`).join("")}${d[3] ? `<button class="btn" style="margin-top:20px" data-a="${d[3][1]}"><span>${d[3][0]}</span>${I("arrow_forward_ios")}</button>` : ""}<p class="fine" style="margin-top:18px">Resumen de ejemplo. Falta la versión completa, revisada por un abogado.</p></div>`,
        menu(4),
      ];
    },
    pv() {
      return [
        head("Privacidad y mis datos"),
        `<div class="fm" style="padding-top:20px"><div class="sum" style="margin-top:0"><b>${I("shield")}Tus datos son tuyos</b>Los usamos para emitir tus pasajes y avisarte cambios. No los vendemos.</div><h2 class="dh">Qué guarda este prototipo</h2><p>Tus viajes con los nombres de quienes viajan, favoritos y preferencias, solo en este dispositivo. El documento, el correo y el teléfono no se guardan.</p><h2 class="dh">Qué se mide</h2><p>Con Google Analytics contamos visitas y pantallas vistas, para mejorar el prototipo. Lo que escribís no se envía.</p><h2 class="dh">Tus derechos</h2><p>Podés pedir acceso a tus datos y recibir respuesta en 10 días corridos. Para corregirlos o borrarlos, el plazo es de 5 días hábiles (Ley 25.326).</p><div class="gr" style="margin-top:18px"><button class="ar" data-a="mine">${I("description", 26)}<span><b>Ver mis datos</b></span>${I("arrow_forward_ios", 18)}</button><button class="ar" data-a="pd">${I("edit", 26)}<span><b>Corregir mis datos</b></span>${I("arrow_forward_ios", 18)}</button><button class="ar" data-a="wipeQ">${I("delete", 26)}<span><b>Borrar mis datos</b></span>${I("arrow_forward_ios", 18)}</button></div></div>`,
        menu(4),
      ];
    },
    ar() {
      return [
        head("Botón de arrepentimiento"),
        `<div class="ac"><div class="sum" style="margin-top:8px"><b>${I("undo")}Tenés 10 días corridos</b>Se cuentan desde la compra. En pasajes aéreos se aplica si tu tarifa permite devolución (Decreto 809/2024, artículo 19). No hace falta que expliques el motivo.</div><h2>Tus compras</h2>${trips()
          .map((t) => {
            const w = why(t);
            return `<article class="tp"><small>Código ${t.id}${t.demo ? ", viaje de ejemplo" : ""}</small><b class="ft">${tname(t)}</b>${t.cx ? `<p class="ic">${I("check")}Solicitud ${t.cx} registrada</p>` : w ? `<p class="ic" style="align-items:flex-start">${I("info")}<span>${w}</span></p>` : `<p>Te devolvemos ${usd(refund(t))}, según tu tarifa.</p><button class="btn sml" data-rv="${t.id}"><span>ARREPENTIRME</span>${I("undo")}</button>`}</article>`;
          })
          .join("")}</div>`,
        menu(4),
      ];
    },
  };
  const PLANE = `<path d="M96 52 74 12h16l42 38z" fill="#9654f4"/><path d="M34 56 14 22h15l27 27z" fill="#6200ee"/><path d="M24 62c0-9 9-14 22-14h104c26 0 44 11 50 23 1 3-1 6-5 7-14 5-32 7-55 7H62C38 85 24 76 24 62z" fill="#fff"/><path d="M27 70c32 7 120 8 171 5-14 7-34 10-58 10H62c-19 0-31-6-35-15z" fill="#efe6fd" stroke="none"/><path d="M24 62c0-9 9-14 22-14h104c26 0 44 11 50 23 1 3-1 6-5 7-14 5-32 7-55 7H62C38 85 24 76 24 62z" fill="none"/><path d="M166 52c10 3 18 7 24 12h-20c-4 0-6-2-6-6z" fill="#6200ee"/><path d="M62 62h.1M78 62h.1M94 62h.1M110 62h.1M126 62h.1M142 62h.1" stroke-width="8" stroke="#6200ee"/><path d="M122 72 70 118H50l28-46z" fill="#9654f4"/><path d="M20 64 4 72h12l20-4z" fill="#6200ee"/>`;
  const sky = () =>
    `<div class="sky" aria-hidden="true">${cloud("cl c1", 150, 24, "9s", "-2s")}<svg class="pl" width="210" height="130" viewBox="0 0 210 130" stroke="#4600a9" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">${PLANE}</svg>${cloud("cl c2", 170, 150, "6s", "-4s")}${cloud("cl c3", 104, 218, "7.5s", "-1s")}</div>`;
  const cloud = (c, w, y, d, l) =>
    `<svg class="${c}" width="${w}" height="${w * 0.42}" viewBox="0 0 150 63" style="top:${y}px;animation-duration:${d};animation-delay:${l}"><path d="M22 61a20 20 0 0 1-1-40 30 30 0 0 1 55-9 24 24 0 0 1 37 13 18 18 0 1 1 13 36z" fill="#fff"/></svg>`;
  const place = (k) =>
    `<div class="dsw"><button class="ds" data-dest="${k}"><img src="a/${pic(k)}" alt=""><span><b>${DEST[k][0]}, ${DEST[k][2]}</b>${DEST[k][1]}</span><em>${k}</em></button>${heart({ t: "d", k }, "hb", DEST[k][0])}</div>`;
  function results() {
    const q = norm(S.q.trim()),
      K = Object.keys(DEST).filter((k) => k != S.from);
    if (!q) {
      const R = S.recent.filter((k) => k != S.from);
      return (
        (R.length ? "<h2>Búsquedas recientes</h2>" + R.map(place).join("") : "") +
        `<h2>Destinos desde ${DEST[S.from][0]}</h2>` +
        K.filter((k) => !R.includes(k))
          .map(place)
          .join("")
      );
    }
    const L = hits();
    return L.length
      ? `<h2 role="status">${L.length} ${L.length > 1 ? "destinos encontrados" : "destino encontrado"}</h2>` +
          L.map(place).join("")
      : `<div class="sum" role="status" style="margin-top:24px"><b>${I("info")}No encontramos “${esc(S.q.trim())}”</b>Revisá cómo está escrito o elegí uno de los destinos disponibles.</div>` +
          K.map(place).join("");
  }
  const hits = () => {
    const q = norm(S.q.trim());
    return q
      ? Object.keys(DEST)
          .filter((k) => k != S.from)
          .filter((k) => match(k, q))
      : [];
  };
  const match = (k, q) =>
    norm(DEST[k].slice(0, 3).join(" ") + " " + k)
      .split(/[\s,-]+/)
      .some((w, i, a) => a.slice(i).join(" ").startsWith(q));
  const pkRow = (w, k) =>
    `<button class="pk" data-pick="${k}" data-w="${w}" aria-pressed="${k == (w == "from" ? S.from : w == "to" ? S.dest : S.tr[+w[1]][w[0]])}"><img src="a/${flag(k)}.png" alt=""><span><b>${DEST[k][0]}</b>${DEST[k][1]}</span><em>${k}</em></button>`;
  function pkList(w, q) {
    const no = w == "to" ? S.from : w[0] == "b" ? S.tr[+w[1]].a : "",
      L = Object.keys(DEST).filter((k) => k != no && (!q || match(k, norm(q.trim()))));
    if (!L.length)
      return `<div class="sum" role="status">No encontramos “${esc(q.trim())}”. Probá con otra ciudad o país.</div>`;
    let c = "";
    return L.map((k) => {
      const h = DEST[k][2] != c ? `<h3 class="grp">${(c = DEST[k][2])}</h3>` : "";
      return h + pkRow(w, k);
    }).join("");
  }
  function picker(w) {
    open(
      `<div class="sk2">${hd(w == "from" ? "¿Desde dónde salís?" : w == "to" ? "¿A dónde viajás?" : w[0] == "a" ? "¿De dónde sale el tramo " + (+w[1] + 1) + "?" : "¿A dónde va el tramo " + (+w[1] + 1) + "?")}<div class="sb"><label class="sr" for="pq">Ciudad, país o aeropuerto</label>${I("search", 28)}<input class="in" type="search" id="pq" data-w="${w}" placeholder="Ciudad, país o aeropuerto" autocomplete="off"></div></div><div id="pl">${pkList(w, "")}</div>`,
      1,
    );
  }
  function setPlace(w, k) {
    S.promo = "";
    if (/^[ab]\d/.test(w)) {
      const i = +w[1],
        t = S.tr[i],
        n = S.tr[i + 1];
      if (w[0] == "a") {
        if (k == t.b) t.b = t.a;
        t.a = k;
      } else {
        if (n && (!n.a || n.a == t.b) && n.b != k) n.a = k;
        t.b = k;
      }
      S.sel = {};
      S.err = null;
      return;
    }
    if (w == "from" && S.tr && S.kind == "mu") S.tr[0].a = k;
    if (w == "from") {
      if (k == S.dest) S.dest = S.from;
      S.from = k;
    } else S.dest = k;
    S.sel = { ida: "", vuelta: "" };
  }
  function choose(k) {
    if (k != S.dest) S.sel = { ida: "", vuelta: "" };
    S.dest = k;
    S.recent = [k, ...S.recent.filter((x) => x != k)].slice(0, 2);
    S.q = "";
    if (S.kind == "mu") {
      S.kind = "rt";
      S.sel = {};
    }
    S.find = 1;
    S.go && (S.kind == "ow" || S.back) ? search() : openCal(S.go ? "vuelta" : "ida");
  }
  const trip = () =>
    `<div class="trip"><span>${I("flight_takeoff")}${LI(S.leg[0] == "m" ? S.leg : "ida").a}</span><span>${I("flight_land")}${LI(S.leg[0] == "m" ? S.leg : "ida").b}</span><span>${I("account_box")}${S.pax}</span><button data-a="home" aria-label="Editar la búsqueda">${I("edit", 30)}</button><button data-a="chat" aria-label="Preguntarle al asistente">${I("help", 30)}</button></div>`;
  const shareLike = (f, l) =>
    `<button data-a="share" aria-label="Compartir">${I("share", 28)}</button>${heart(flightF(f, l), "", "este vuelo", 28)}`;
  function draw(keep) {
    const y = $("m").scrollTop,
      [a, b, c] = V[S.v]();
    $("top").innerHTML = a;
    $("m").innerHTML = b;
    $("bot").innerHTML = c;
    $("m").scrollTop = keep ? y : 0;
    const fb = (S.v == "tix" || S.v == "det") && document.querySelector(".fab");
    if (fb)
      fb.style.bottom = $("app").getBoundingClientRect().bottom - $("m").getBoundingClientRect().bottom + 16 + "px";
    const o = document.querySelector(".ms .on");
    if (o) o.parentNode.scrollLeft = o.offsetLeft - (o.parentNode.clientWidth - o.offsetWidth) / 2;
    if (!keep) document.querySelector("h1")?.focus({ preventScroll: true });
  }
  const ORD =
      "home promos favs acc trips pd av ax pv ar lg doc find cal load list det pdet pax method card proc done tix ck1 ck2 ck3 bp help".split(
        " ",
      ),
    STP = { list: 25, det: 25, load: 25, pdet: 25, pax: 50, method: 75, card: 100, ck1: 33, ck2: 67, ck3: 100 };
  let ga;
  const go = (v) => {
    reply();
    clearTimeout(tm);
    clearTimeout(ga);
    $("toast").textContent = "";
    const b = back1 || ORD.indexOf(v) < ORD.indexOf(S.v);
    back1 = 0;
    S.v = v;
    window.medir?.(v);
    draw();
    stepWas = STP[v] || 0;
    const A = $("app");
    A.classList.remove("go", "rev");
    void A.offsetWidth;
    A.classList.add("go");
    if (b) A.classList.add("rev");
    ga = setTimeout(() => A.classList.remove("go", "rev"), 900);
  };
  function search() {
    if (S.v == "home") S.ret = "";
    if (S.kind == "mu") {
      for (let i = 0; i < S.tr.length; i++)
        for (const f of ["a", "b", "d"])
          if (!S.tr[i][f]) {
            S.err = { i, f };
            if (S.v != "home") go("home");
            else draw(1);
            const q = $(f == "d" ? "d-" + i : "b-" + f + i);
            q.scrollIntoView({ block: "center", behavior: "smooth" });
            q.focus({ preventScroll: true });
            return;
          }
      S.err = null;
      S.sel = {};
      S.leg = "m0";
      S.air = "";
      go("load");
      tm = setTimeout(() => go("list"), 1800);
      return;
    }
    if (!S.go || (S.kind != "ow" && !S.back)) {
      openCal(S.go ? "vuelta" : "ida");
      return toast(
        "Primero elegí " +
          (S.go ? "la fecha de vuelta." : S.kind == "ow" ? "la fecha de tu viaje." : "las fechas de tu viaje."),
      );
    }
    S.leg = "ida";
    S.air = "";
    go("load");
    tm = setTimeout(() => go("list"), 1800);
  }
  function openCal(l) {
    S.leg = l;
    const b =
      (l == "ida"
        ? S.go
        : l == "vuelta"
          ? S.back || S.go
          : S.tr
              .slice(0, +l[1] + 1)
              .map((q) => q.d)
              .filter(Boolean)
              .pop()) || today();
    S.cal = b.slice(0, 8) + "01";
    go("cal");
  }

  // Viajes comprados y check-in
  const tq = (t) => ({ kind: t.kind, from: t.from, dest: t.dest, go: t.go, back: t.back, tr: t.tr }),
    legI = (t, k) => ({ ...withS(tq(t), () => LI(k)), f: t.legs.find((x) => x.k == k).f });
  const mkTrip = (id, q) => {
    const L = legs().map((k) => ({ k, f: { ...find(S.sel[k]) } }));
    L.forEach((x) => (x.f.no = +num(x.f).split(" ")[1]));
    return {
      id,
      at: today(),
      kind: S.kind,
      from: S.from,
      dest: S.dest,
      go: S.go,
      back: S.back,
      tr: S.kind == "mu" ? S.tr.map((t) => ({ ...t })) : null,
      legs: L,
      ci: {},
      ...q,
    };
  };
  function addTrip() {
    S.trips = [
      mkTrip(S.code, { people: S.people.slice(0, S.pax).map((p) => ({ n: p.n || "", a: p.a || "" })) }),
      ...S.trips,
    ];
    S.bought = 1;
    put("vg-trips", S.trips);
  }
  // Un viaje de ejemplo que sale mañana, para poder probar el check-in sin esperar
  function trips() {
    if (!S.trips.some((t) => t.demo && t.go > today()))
      S.trips = [
        ...S.trips.filter((t) => !t.demo),
        withS(
          {
            kind: "rt",
            from: "BUE",
            dest: "GIG",
            go: plus(1),
            back: plus(8),
            sel: { ida: "i2", vuelta: "v2" },
            pax: 2,
          },
          () =>
            mkTrip("VG7RIO", {
              demo: 1,
              people: [
                { n: "Jorge Luis", a: "López" },
                { n: "Ana", a: "López" },
              ],
            }),
        ),
      ];
    return S.trips;
  }
  const tripBy = (id) => trips().find((t) => t.id == id),
    tname = (t) =>
      t.kind == "mu" ? t.tr.map((x) => DEST[x.b][0]).join(", ") : DEST[t.from][0] + " a " + DEST[t.dest][0];
  const dep = (t, k) => {
      const x = legI(t, k),
        d = P(x.d),
        [h, m] = x.f.h.split(".");
      d.setHours(+h, +m);
      return d;
    },
    first = (t) => dep(t, t.legs[0].k);
  const stage = (t, k) => {
    const h = (dep(t, k) - Date.now()) / 36e5;
    return t.cx ? "off" : h < 0 ? "past" : h < 1 ? "shut" : h <= 48 ? "open" : "wait";
  };
  const left = (t, k) => t.people.map((_, i) => i).filter((i) => !t.ci[k]?.[i]),
    opens = (t, k) => {
      const d = new Date(dep(t, k) - 48 * 36e5);
      return (
        d.getDate() +
        " de " +
        MES[d.getMonth()].toLowerCase() +
        ", " +
        pad(d.getHours()) +
        "." +
        pad(d.getMinutes()) +
        " hs"
      );
    };
  const allL = () =>
    trips()
      .flatMap((t) => t.legs.map((x) => ({ t, k: x.k })))
      .sort((a, b) => dep(a.t, a.k) - dep(b.t, b.k));
  const nextCk = () => allL().find((q) => stage(q.t, q.k) == "open" && left(q.t, q.k).length),
    nextLeg2 = () => allL().find((q) => ["open", "shut", "wait"].includes(stage(q.t, q.k)));
  const openN = () =>
    S.trips.filter((t) => !t.demo).flatMap((t) => t.legs.filter((x) => stage(t, x.k) == "open" && left(t, x.k).length))
      .length;
  const when = (t, k) => {
    const x = legI(t, k);
    return (x.d == today() ? "Hoy" : x.d == plus(1) ? "Mañana" : sd(x.d)) + ", " + x.f.h + " hs";
  };
  const act = (t, k, c) => {
    const n = left(t, k).length,
      d = t.people.length - n;
    return stage(t, k) != "open" && !d
      ? ""
      : `${n && stage(t, k) == "open" ? `<button class="btn ${c}" data-ck="${t.id}|${k}"><span>HACER CHECK-IN</span>${I("check")}</button>` : ""}${d ? `<button class="btn ${c} ${n ? "gh" : ""}" data-bp="${t.id}|${k}"><span>VER TARJETA DE EMBARQUE</span>${I("airplane_ticket")}</button>` : ""}`;
  };
  function nextCard({ t, k }) {
    const x = legI(t, k),
      st = stage(t, k),
      n = left(t, k).length;
    return `<section class="nxc" aria-label="Tu próximo vuelo"><small>${st == "open" ? (n ? "Check-in abierto" : "Check-in listo") : "Tu próximo vuelo"}${t.demo ? "<em>Viaje de ejemplo</em>" : ""}</small><b>${DEST[x.a][0]} a ${DEST[x.b][0]}</b><p>${when(t, k)}, ${AIR[x.f.al]}</p>${act(t, k, "wh") || `<p>${st == "wait" ? "El check-in abre el " + opens(t, k) : "El check-in ya cerró"}</p>`}</section>`;
  }
  function tripCard(t) {
    return `<article class="tp"><small>${t.kind == "mu" ? `Multidestino, ${t.legs.length} tramos` : t.kind == "rt" ? "Ida y vuelta" : "Solo ida"}${t.demo ? "<em>Viaje de ejemplo</em>" : ""}</small><b class="ft">${tname(t)}</b><p>Código ${t.id}, ${t.people.length} ${t.people.length == 1 ? "pasajero" : "pasajeros"}</p>${
      t.cx
        ? `<p class="ic">${I("undo")}Compra revocada, solicitud ${t.cx}</p>`
        : t.legs
            .map(({ k }) => {
              const x = legI(t, k),
                st = stage(t, k);
              return `<div class="tl2"><div><b>${x.a} a ${x.b}</b><span>${when(t, k)}</span></div>${act(t, k, "sml") || `<p class="fine">${st == "wait" ? "El check-in abre el " + opens(t, k) : st == "past" ? "Vuelo realizado" : "El check-in ya cerró"}</p>`}</div>`;
            })
            .join("")
    }<button class="lnk" data-tk="${t.id}">Ver pasajes</button></article>`;
  }
  const ckNote = () => {
    const t = S.trips[0],
      k = t?.legs[0].k;
    if (!t) return "";
    const o = stage(t, k) == "open";
    return `<button class="nck" data-a="acc">${I("account_circle", 32)}<span><b>${o ? "Ya podés hacer el check-in" : "Después, hacé tu check-in"}</b>${o ? "Lo encontrás en la sección Mi cuenta." : `Desde la sección Mi cuenta. Abre el ${opens(t, k).replace(/,.*/, "")}.`}</span>${I("arrow_forward_ios", 18)}</button>`;
  };
  const ckTop = (t, k) => {
    const x = legI(t, k);
    return `<div class="vc" style="margin:0 0 20px"><span>${when(t, k)}</span><span>${num(x.f)}</span><b>${DEST[x.a][0]} a ${DEST[x.b][0]}</b><b>${t.id}</b></div>`;
  };
  // Asientos: ocupación ficticia y fija por vuelo. La app propone y la persona decide
  const ROWS = [10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21],
    hash = (s) => {
      let h = 7;
      for (const c of s) h = (h * 31 + c.charCodeAt(0)) % 99991;
      return h;
    };
  const taken = (t, k, s) =>
    (Object.values(t.ci[k] || {}).includes(s) && !Object.values(S.ck?.seats || {}).includes(s)) ||
    hash(s + t.id + k) % 10 < 4;
  function suggest() {
    const c = S.ck,
      t = tripBy(c.id),
      need = c.sel.filter((i) => !c.seats[i]),
      free = (s) => !taken(t, c.k, s) && !Object.values(c.seats).includes(s);
    if (need.length > 1 && need.length < 4)
      for (const n of ROWS)
        for (const g of ["ABC", "DEF"])
          for (let j = 0; j + need.length <= 3; j++) {
            const q = [...g.slice(j, j + need.length)].map((l) => n + l);
            if (q.every(free)) {
              need.forEach((i, m) => (c.seats[i] = q[m]));
              return;
            }
          }
    for (const i of need) {
      const q = ROWS.flatMap((n) => [..."AFCDBE"].map((l) => n + l)).find(free);
      c.seats[i] = q;
    }
  }
  function prefSeat(L) {
    const c = S.ck,
      t = tripBy(c.id),
      o = parseInt(c.seats[c.cur]),
      used = Object.entries(c.seats)
        .filter((x) => +x[0] != c.cur)
        .map((x) => x[1]);
    if (L.includes(c.seats[c.cur].slice(-1))) return;
    const q = ROWS.flatMap((n) => [...L].map((l) => n + l))
      .filter((s) => !taken(t, c.k, s) && !used.includes(s))
      .sort((a, b) => Math.abs(parseInt(a) - o) - Math.abs(parseInt(b) - o))[0];
    if (!q) return toast("No quedan lugares de ese tipo.");
    c.seats[c.cur] = q;
    draw(1);
    const e = document.querySelector(`[data-st="${q}"]`);
    e.scrollIntoView({ block: "center", behavior: still() ? "auto" : "smooth" });
    bump(e);
  }
  // Dibujo con aspecto de código, no codifica datos
  const qr = (s) => {
    let h = hash(s),
      o = "";
    const n = 21,
      F = (x, y) =>
        `<path d="M${x} ${y}h7v7h-7zM${x + 1} ${y + 1}v5h5v-5z" fill-rule="evenodd"/><path d="M${x + 2} ${y + 2}h3v3h-3z"/>`;
    for (let y = 0; y < n; y++)
      for (let x = 0; x < n; x++) {
        h = (h * 73 + 41) % 99991;
        if (((x < 8 || x > 12) && y < 8) || (x < 8 && y > 12)) continue;
        if (h % 100 < 48) o += `M${x} ${y}h1v1h-1z`;
      }
    return `<svg width="150" height="150" viewBox="0 0 21 21" fill="#2a0066" shape-rendering="crispEdges" role="img" aria-label="Código de embarque de ejemplo">${F(0, 0)}${F(14, 0)}${F(0, 14)}<path d="${o}"/></svg>`;
  };
  // Arrepentimiento
  const refund = (t) => Math.round(t.legs.reduce((a, x) => a + (x.f.p * x.f.ref) / 100, 0) * t.people.length),
    why = (t) => {
      const n = Math.round((P(today()) - P(t.at)) / 864e5);
      return first(t) < Date.now()
        ? "El viaje ya empezó."
        : n > 10
          ? "Pasaron más de 10 días desde la compra."
          : t.legs.some((x) => !x.f.ref)
            ? "Tu tarifa no permite devolución. Lo viste antes de pagar, en “Antes de pagar”."
            : "";
    };
  const tog = (k, t, d) =>
    `<label class="tg2"><span><b>${t}</b>${d}</span><input type="checkbox" role="switch" data-pf="${k}" ${S.pref[k] ? "checked" : ""}></label>`;
  function prefs() {
    put("vg-pref", S.pref);
    const c = document.documentElement.classList;
    c.toggle("hc", !!S.pref.hc);
    c.toggle("rm", !!S.pref.rm);
    c.toggle("z1", S.pref.size == 1);
    c.toggle("z2", S.pref.size == 2);
  }
  const DOC = {
    ter: [
      "Términos y condiciones",
      "Comprás el vuelo a través de Vuelos Globales y lo opera la aerolínea. Ves el precio final antes de pagar.",
      [
        ["Tu compra", "El pasaje queda confirmado cuando recibís el código de reserva."],
        ["Precio", "El total incluye tarifa, cargos e impuestos. No sumamos costos después."],
        ["Tus responsabilidades", "Revisar nombres y documentos, y llegar a tiempo al aeropuerto."],
      ],
    ],
    pri: [
      "Política de privacidad",
      "Pedimos solo los datos necesarios para que viajes y te decimos para qué usamos cada uno.",
      [
        [
          "Qué pedimos y para qué",
          "Nombre y documento, para emitir el pasaje. Correo y teléfono, para avisarte cambios.",
        ],
        ["Con quién los compartimos", "Con la aerolínea y con quien procesa el pago, solo para tu viaje."],
        ["El asistente", "Responde de forma automática con los datos del vuelo. No compra ni cancela por vos."],
      ],
      ["VER Y GESTIONAR MIS DATOS", "pv"],
    ],
    cam: [
      "Cambios y devoluciones",
      "Depende de tu tarifa. Antes de pagar te mostramos si permite cambios y cuánto se devuelve.",
      [
        ["Cambios", "Algunas tarifas cobran un cargo. En todas se paga la diferencia de precio, si la hay."],
        [
          "Devoluciones",
          "Las tarifas flexibles devuelven un porcentaje. Las promocionales pueden no tener devolución.",
        ],
        ["Arrepentimiento", "Tenés 10 días corridos desde la compra si tu tarifa permite devolución."],
      ],
      ["BOTÓN DE ARREPENTIMIENTO", "ar"],
    ],
    der: [
      "Derechos del pasajero",
      "Si tu vuelo se demora o se cancela, la aerolínea tiene obligaciones con vos.",
      [
        [
          "Demora de más de 4 horas",
          "Podés pedir que te devuelvan el dinero. También corresponden comidas, según la causa.",
        ],
        ["Demora de más de 8 horas", "Se suma alojamiento y traslado, según la causa."],
        ["Cancelación", "Te tienen que ofrecer otro vuelo o la devolución."],
        ["Cuándo no hay asistencia", "Por ejemplo, ante mal tiempo o fuerza mayor."],
        ["Dónde reclamar", "Primero a la aerolínea y después a la ANAC, que tiene una conciliación gratuita en línea."],
        ["La norma", "Decreto 809/2024 y sus modificaciones, para vuelos regidos por la ley argentina."],
      ],
    ],
    coo: [
      "Datos en tu dispositivo",
      "Guardamos lo mínimo para que la app te recuerde. No usamos publicidad de terceros.",
      [
        ["Qué se guarda", "Viajes con los nombres de quienes viajan, favoritos y preferencias."],
        ["Qué se mide", "Visitas y pantallas vistas, con Google Analytics y sus cookies. Lo que escribís no se envía."],
        ["Cómo borrarlo", "Desde Privacidad y mis datos, cuando quieras."],
      ],
      ["VER Y GESTIONAR MIS DATOS", "pv"],
    ],
  };

  // Favoritos
  const still = () => S.pref.rm || matchMedia("(prefers-reduced-motion:reduce)").matches;
  const withS = (q, fn) => {
    const o = S;
    S = { ...S, promo: "", pin: null, ...q };
    try {
      return fn();
    } finally {
      S = o;
    }
  };
  function like(k, b) {
    const it = k[0] == "r" && S.v != "favs" ? tripF() : FV[k],
      on = isF(favK(it));
    if (it.t == "r" && !on && it.kind == "mu" && it.tr.some((t) => !t.a || !t.b))
      return toast("Completá origen y destino de cada tramo y lo guardo.");
    S.wf = JSON.stringify(S.fav);
    S.fav = on ? S.fav.filter((x) => favK(x) != favK(it)) : [it, ...S.fav];
    saveF();
    const end = () => {
      draw(1);
      const h = document.querySelector(`[data-like="${favK(it)}"]`);
      h?.focus({ preventScroll: true });
      if (h && !on) h.classList.add("brst");
      bump(document.querySelector(".bdg"));
      if (on) toast("Quitado de Favoritos.", "undoF", "Deshacer");
      else toast("Guardado en Favoritos.", "favs", "Ver");
    };
    const c = b.closest(".fv");
    if (c && !still()) {
      c.classList.add("out");
      setTimeout(() => S.v == "favs" && end(), 220);
    } else end();
  }
  const FT = { todo: "Todo", r: "Viajes", v: "Vuelos", p: "Promos", d: "Destinos" },
    old = (d) => d && d <= today(),
    sd = (d) => (d ? fd(d).replace(/ \d+$/, "") : "Sin fecha");
  const legsF = (x) =>
    x.kind == "mu"
      ? x.tr
      : [{ a: x.from, b: x.dest, d: x.go }, ...(x.kind == "rt" ? [{ a: x.dest, b: x.from, d: x.back }] : [])];
  function favC(x) {
    const k = favK(x);
    FV[k] = x;
    let im,
      lab,
      t,
      sub = "",
      pr = "",
      go;
    if (x.t == "p") {
      const d = withS({ from: x.from }, () => deal(x.k));
      im = `d-${x.k}.jpg`;
      lab = `Promo, ${d.off}% menos`;
      t = DEST[x.k][0] + ", " + DEST[x.k][2];
      sub = `<span>Desde ${DEST[x.from][0]}, ida y vuelta</span><span>${span(d)}</span>`;
      pr = usd(d.now);
      go = "Ver promo";
    } else if (x.t == "d") {
      im = pic(x.k);
      lab = "Destino";
      t = DEST[x.k][0] + ", " + DEST[x.k][2];
      sub = `<span>${DEST[x.k][1]}</span>`;
      go = "Buscar vuelos";
    } else if (x.t == "v") {
      im = pic(x.b);
      lab = x.n;
      t = DEST[x.a][0] + " a " + DEST[x.b][0];
      sub = `<span>${fd(x.d)}, ${x.f.h} hs</span><span>${AIR[x.f.al]}, ${stop(x.f).replace(/^D/, "d")}</span>`;
      pr = usd(x.f.p);
      go = old(x.d) ? "Elegir otra fecha" : "Ver vuelo";
      if (old(x.d)) sub += '<span class="ev">La fecha ya pasó</span>';
    } else {
      const L = legsF(x),
        ok = L.every((q) => q.d && !old(q.d));
      im = pic(x.kind == "mu" ? L[0].b : x.dest);
      lab = x.kind == "mu" ? `Multidestino, ${L.length} tramos` : x.kind == "rt" ? "Ida y vuelta" : "Solo ida";
      t = x.kind == "mu" ? L.map((q) => DEST[q.b][0]).join(", ") : DEST[x.from][0] + " a " + DEST[x.dest][0];
      sub =
        `<ol class="tl">${L.map((q) => `<li><b>${q.a} a ${q.b}</b><span>${sd(q.d)}</span></li>`).join("")}</ol>` +
        (L.some((q) => old(q.d)) ? '<span class="ev">Una fecha ya pasó</span>' : "");
      pr = ok
        ? "<i>Desde</i>" +
          usd(
            withS({ kind: x.kind, from: x.from, dest: x.dest, go: x.go, back: x.back, tr: x.tr }, () =>
              legs().reduce((a, l) => a + Math.min(...gen(l).map((f) => f.p)), 0),
            ),
          )
        : "";
      go = ok ? "Ver vuelos" : "Elegir fechas";
    }
    return `<article class="fv"><button class="fo" data-open="${k}"><img src="a/${im}" alt=""><span class="fb"><small>${lab}</small><b class="ft">${t}</b>${sub}<span class="fz"><strong>${pr}</strong><em>${go}${I("arrow_forward_ios", 14)}</em></span></span></button>${heart(x, "hb", t)}</article>`;
  }
  function favList() {
    const L = S.fchip == "todo" ? S.fav : S.fav.filter((x) => x.t == S.fchip);
    if (L.length) return L.map(favC).join("");
    const E = {
      r: [
        "Sin viajes guardados",
        "Armá una búsqueda de ida, ida y vuelta o multidestino y tocá “Guardar este viaje”.",
        "BUSCAR VUELOS",
        "home",
      ],
      v: [
        "Sin vuelos guardados",
        "En los resultados, tocá el corazón del vuelo que te interese.",
        "BUSCAR VUELOS",
        "home",
      ],
      p: ["Sin promos guardadas", "Tocá el corazón de una promo para tenerla a mano.", "VER PROMOS", "promos"],
      d: [
        "Sin destinos guardados",
        "Guardá las ciudades que querés conocer desde el buscador.",
        "EXPLORAR DESTINOS",
        "find",
      ],
    }[S.fchip];
    return `<div class="nop"><h3>${E[0]}</h3>${E[1]}<button class="btn" data-a="${E[3]}"><span>${E[2]}</span>${I("arrow_forward_ios")}</button></div>`;
  }
  function openF(k) {
    const x = FV[k];
    S.promo = "";
    S.find = 0;
    S.pin = null;
    S.air = "";
    S.direct = S.bagf = false;
    S.err = null;
    if (x.t == "p") {
      S.from = x.from;
      const d = deal(x.k);
      Object.assign(S, { promo: x.k, dest: x.k, kind: "rt", go: d.go, back: d.back, sel: { ida: "ip", vuelta: "vp" } });
      go("pdet");
    } else if (x.t == "d") {
      if (x.k == S.from)
        return toast("Hoy salís desde " + DEST[x.k][0] + ". Cambiá el origen en Búsqueda para volar ahí.");
      choose(x.k);
    } else if (x.t == "v") {
      Object.assign(S, { kind: "ow", from: x.a, dest: x.b, go: x.d, back: "", leg: "ida", sel: {}, pin: x });
      if (old(x.d)) {
        S.go = "";
        S.find = 1;
        S.pin = null;
        openCal("ida");
        toast("Esa fecha ya pasó. Elegí otra y busco de nuevo.");
      } else {
        S.sel = { ida: DATA.ida.find((f) => f.h == x.f.h && f.al == x.f.al).id };
        go("list");
        $(S.sel.ida)?.closest(".c").scrollIntoView({ block: "center" });
      }
    } else {
      const c = (d) => (old(d) ? "" : d);
      Object.assign(S, {
        kind: x.kind,
        from: x.from,
        dest: x.dest,
        go: c(x.go),
        back: c(x.back),
        tr: x.tr ? x.tr.map((t) => ({ ...t, d: c(t.d) })) : S.tr,
        pax: x.pax,
        sel: {},
        leg: x.kind == "mu" ? "m0" : "ida",
      });
      if (legs().every((l) => LI(l).d)) search();
      else {
        go("home");
        toast("Recuperé tu viaje. Solo falta elegir la fecha.");
      }
    }
    S.ret = "favs";
  }

  // Asistente: reglas, solo con los datos de arriba
  const norm = (s) =>
    s
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");
  function answer(t) {
    const s = norm(t),
      v = S.v == "help" ? S.hv : S.v,
      known =
        ![
          "home",
          "cal",
          "load",
          "find",
          "promos",
          "favs",
          "acc",
          "trips",
          "pd",
          "av",
          "ax",
          "pv",
          "ar",
          "lg",
          "doc",
          "ck1",
          "ck2",
          "ck3",
          "bp",
        ].includes(v) && !(v == "tix" && S.tb != "done"),
      f = v == "det" ? find(S.det) : v == "list" ? find(S.sel[S.leg]) : 0,
      A = f ? [f] : v == "list" ? DATA[S.leg] : picked(),
      each = (g) =>
        A.map((x) => `${v == "list" || v == "det" ? "El" : LI(legOf(x.id)).n} de las ${x.h}: ${g(x)}.`).join("\n"),
      low = (x) => x[0].toLowerCase() + x.slice(1);
    if (/(paga|compra|reserva|confirma)(lo|la|r)?\b.*(vos|por mi|ya|ahora)|\bpagalo|\bcompralo|\breservalo/.test(s))
      return "No puedo pagar ni confirmar por vos. El cobro se hace solo si tocás PAGAR.";
    if (/segur|tarjeta|confia|estafa/.test(s))
      return "En la app final los datos de la tarjeta viajan cifrados y ves el total antes de pagar. En este prototipo la tarjeta es de prueba y no se cobra nada.";
    if (/^(hola|buenas|buen dia)/.test(s) && s.length < 18) return "¡Hola! Contame qué necesitás saber de tu viaje.";
    if (/^(gracias|genial|perfecto|ok)\b/.test(s)) return "¡De nada! Si te surge otra duda, estoy acá.";
    if (/favorit|guard/.test(s))
      return [
        "Tocá el corazón en un vuelo, una promo, un destino o en “Guardar este viaje”. Todo queda en Favoritos y desde ahí retomás la compra.",
        "favs",
        "Ver Favoritos",
      ];
    if (/check|embarque|asiento/.test(s)) {
      const q = nextCk();
      return [
        q
          ? `Tenés el check-in abierto para ${tname(q.t)}. Son 3 pasos: pasajeros, asientos y confirmación.`
          : "El check-in abre 48 horas antes de cada vuelo y se hace en Mi cuenta, en Pasajes y check-in.",
        "trips",
        "Ir a Pasajes y check-in",
      ];
    }
    if (/multi|varios|tramo/.test(s))
      return [
        "En Búsqueda elegí Multidestino. Podés cargar de 2 a 4 tramos, y cada uno arranca donde terminó el anterior.",
        "mdest",
        "Armar un multidestino",
      ];
    if (/mas barat|menor precio|mas economic/.test(s) && v == "list") {
      const c = [...DATA[S.leg]].sort((a, b) => a.p - b.p)[0];
      return `El más barato es el de las ${c.h}, de ${AIR[c.al]}: ${usd(c.p)} por persona.\n${stop(c)}, ${durT(c.dur)}.\n${bagT(c)}.\n${ref(c)}.`;
    }
    if (/paso|falta/.test(s)) {
      const n = { load: 1, list: 1, det: 1, pdet: 1, pax: 2, method: 3, card: 4 }[v];
      return n
        ? `Estás en el paso ${n} de 4: vuelos, pasajeros, medio de pago y pago.`
        : "Son 4 pasos: vuelos, pasajeros, medio de pago y pago.";
    }
    if (/promo|oferta|descuento|cuota/.test(s))
      return [
        "En Promos podés buscar por destino, mes o aerolínea, y filtrar por precio, vuelos directos, valija o devolución. El precio que ves es final, por persona, ida y vuelta.",
        "promos",
        "Ver promos",
      ];
    const topic = /aerolinea|empresa|compania|opera/.test(s)
      ? (x) => "lo opera " + AIR[x.al]
      : /cancel|devol|reembols/.test(s)
        ? (x) => low(ref(x))
        : /cambi/.test(s)
          ? (x) => low(chg(x))
          : /valija|equipaje|mochila|mano/.test(s)
            ? (x) => low(bagT(x))
            : /escala|direct|hora|dur|tarda/.test(s)
              ? (x) => (x.via ? stop(x) : "directo") + ", " + durT(x.dur)
              : /precio|cuesta|total|barat|impuesto/.test(s)
                ? (x) => usd(x.p) + " por persona, con impuestos"
                : 0;
    if (!topic)
      return "No tengo ese dato y prefiero no inventarlo. Puedo ayudarte con precio, escalas, duración, equipaje, cambios, cancelación y seguridad del pago.";
    return known && A.length
      ? each(topic)
      : [
          "Eso depende del vuelo. Buscá tus fechas y te lo muestro para cada opción antes de que elijas.",
          "home",
          "Buscar vuelos",
        ];
  }
  const D = $("d"),
    open = (h, tall) => {
      D.className = tall ? "tall" : "";
      D.innerHTML = h;
      D.scrollTop = 0;
      D.open || D.showModal();
    },
    hd = (t) =>
      `<div class="hd"><h2 id="dt" style="font-size:18px">${t}</h2><button class="rb" data-a="x" aria-label="Cerrar">${I("close_small", 32)}</button></div>`;
  // Ayuda: conversación a pantalla completa. Recuerda desde qué pantalla se abrió y vuelve ahí
  function chat() {
    if (S.v == "help") return;
    S.hv = S.v == "load" ? "list" : S.v;
    S.hs = $("m").scrollTop;
    go("help");
    if (S.log.length) $("m").scrollTop = 1e6;
  }
  const hello = () => {
    const v = S.hv,
      L = LI(legs().includes(S.leg) ? S.leg : legs()[0]);
    return v == "list"
      ? `Estás eligiendo el vuelo de ${DEST[L.a][0]} a ${DEST[L.b][0]}. ¿Qué querés saber?`
      : v == "det"
        ? "Estás viendo el detalle de un vuelo. ¿Qué querés saber?"
        : v == "pdet"
          ? `Estás viendo la promo a ${DEST[S.promo][0]}. ¿Qué querés saber?`
          : ["pax", "method", "card"].includes(v)
            ? "Ya falta poco para terminar tu compra. ¿Tenés alguna duda?"
            : ["done", "tix", "bp", "ck1", "ck2", "ck3", "trips"].includes(v)
              ? "Tu compra ya está hecha. ¿Querés revisar alguna condición?"
              : "Hola, te ayudo a entender cada vuelo antes de pagar. Si no tengo un dato, te lo digo.";
  };
  const sug = () =>
    (
      ({
        list: ["¿Cuál es el más barato?", "¿Incluye valija?", "¿Qué pasa si cancelo?", "¿Tiene escalas?"],
        det: ["¿Incluye valija?", "¿Qué pasa si cancelo?", "¿Puedo cambiar la fecha?"],
        pdet: ["¿Incluye valija?", "¿Qué pasa si cancelo?", "¿Cuántos pasos faltan?"],
        pax: ["¿Cuántos pasos faltan?", "¿Qué pasa si cancelo?", "¿Es seguro pagar?"],
        method: ["¿Es seguro pagar?", "¿Cuántos pasos faltan?", "¿Qué pasa si cancelo?"],
        card: ["¿Es seguro pagar?", "¿Qué pasa si cancelo?", "¿Puedo cambiar la fecha?"],
        done: ["¿Qué pasa si cancelo?", "¿Puedo cambiar la fecha?", "¿Incluye valija?"],
        tix: ["¿Qué pasa si cancelo?", "¿Puedo cambiar la fecha?", "¿Incluye valija?"],
      })[S.hv] || ["¿Cómo busco varios destinos?", "¿Qué promos hay?", "¿Cómo guardo un vuelo?", "¿Es seguro pagar?"]
    )
      .filter((q) => !S.log.some((x) => x[1] == q))
      .slice(0, S.log.length ? 2 : 4);
  const row = (x, nw) =>
    `<div class="mr ${x[0] ? "me" : ""} ${nw ? "nw" : ""}">${x[0] ? "" : `<span class="av">${I("flight", 20)}</span>`}<div class="cb">${esc(
      x[1],
    )
      .split("\n")
      .map((p) => `<p>${p}</p>`)
      .join(
        "",
      )}${x[2] ? `<button class="ca" data-a="${x[2]}">${x[3]}${I("arrow_forward_ios", 16)}</button>` : ""}</div></div>`;
  const talk = () => {
    const L = S.log;
    return (
      row([0, hello()], !L.length) +
      L.map((x, i) => row(x, i == L.length - 1)).join("") +
      (S.ty
        ? `<div class="mr nw" id="typ"><span class="av">${I("flight", 20)}</span><div class="cb dots" role="status"><span class="sr">Escribiendo</span><i></i><i></i><i></i></div></div>`
        : `<div class="qs">${S.hv == "list" ? '<button class="y" data-a="cmp">Comparar 3 vuelos</button>' : ""}${sug()
            .map((q) => `<button data-q="${q}">${q}</button>`)
            .join("")}</div>`)
    );
  };
  // La última pregunta queda arriba y la respuesta se lee entera debajo
  function talkUp() {
    $("log").innerHTML = talk();
    const M = document.querySelectorAll(".mr.me"),
      q = M[M.length - 1];
    if (q)
      $("m").scrollTo({
        top: $("m").scrollTop + q.getBoundingClientRect().top - $("m").getBoundingClientRect().top - 12,
        behavior: still() ? "auto" : "smooth",
      });
  }
  function reply() {
    if (!S.ty) return;
    const a = answer(S.ty);
    S.ty = "";
    S.log.push([0, ...[].concat(a)]);
  }
  function askIt(t) {
    if (!(t = t.trim()) || S.ty) return;
    S.log.push([1, t]);
    S.ty = t;
    $("qa").value = "";
    $("qa").blur();
    document.querySelector(".sbt").disabled = true;
    const first = S.log.length == 1;
    if (first) draw(1);
    talkUp();
    tm = setTimeout(
      () => {
        reply();
        talkUp();
      },
      still() ? 0 : 850,
    );
  }
  function cmp() {
    const A = DATA[S.leg].slice(0, 3),
      R = (t, g) =>
        `<tr><th colspan="3" scope="colgroup">${t}</th></tr><tr>${A.map((f) => `<td>${g(f)}</td>`).join("")}</tr>`;
    open(
      hd(S.leg[0] == "m" ? "Vuelos del " + LI(S.leg).n.toLowerCase() : "Vuelos de " + S.leg) +
        `<div class="bub">El de las ${A[0].h} es el más barato, pero ${A[0].dur > A[1].dur ? `tarda ${durT(A[0].dur - A[1].dur)} más que el de las ${A[1].h}, ` : ""}no incluye valija y no devuelve el dinero si cancelás.</div><table><thead><tr>${A.map((f) => `<th scope="col">${f.h} hs</th>`).join("")}</tr></thead><tbody>${R("Aerolínea", (f) => logo(f.al, "tb", 1) + AIR[f.al])}${R("Precio por persona", (f) => `<b>${usd(f.p)}</b>`)}${R("Escalas y duración", (f) => stop(f) + ", " + durT(f.dur))}${R("Equipaje", bagT)}${R("Cambios", (f) => (f.chg ? usd(f.chg) + " más diferencia" : "Solo diferencia de tarifa"))}${R("Cancelación", (f) => (f.ref ? "Devuelve " + f.ref + "%" : "Sin devolución"))}<tr>${A.map((f) => `<td><button data-ch="${f.id}" aria-label="Elegir el de las ${f.h}">Elegir</button></td>`).join("")}</tr></tbody></table>`,
    );
  }
  let back1 = 0;
  const LEG2 = ["ida", "vuelta"];
  const ACT = {
    pick() {
      const id = S.det;
      S.sel[S.leg] = id;
      back1 = 1;
      go("list");
      const c = $(id)?.closest(".c");
      c?.scrollIntoView({ block: "center" });
      toast("Elegiste el vuelo de las " + find(id).h + ". Podés cambiarlo antes de pagar.");
    },
    pdno() {
      D.close();
      back1 = 1;
      go("acc");
      toast("No guardamos los cambios.");
    },
    favs() {
      S.find = 0;
      S.ret = "";
      if (S.promo) {
        S.promo = "";
        S.go = S.back = "";
        S.sel = {};
      }
      go("favs");
    },
    undoF() {
      S.fav = JSON.parse(S.wf);
      saveF();
      draw(1);
      toast("Listo, volvió a Favoritos.");
    },
    reset() {
      clearTimeout(tm);
      S.ty = "";
      S.log = [];
      draw();
      toast("Empezamos una conversación nueva.");
    },
    mdest() {
      ACT.home();
      if (S.kind != "mu") document.querySelector("[value=mu]").click();
    },
    chat,
    cmp,
    search,
    x() {
      D.close();
    },
    promos() {
      S.find = 0;
      S.ret = "";
      if (S.v != "pdet") {
        S.pq = "";
        S.chip = "todas";
      }
      if (S.promo) S.go = S.back = "";
      S.promo = "";
      S.sel = { ida: "", vuelta: "" };
      go("promos");
    },
    pwipe() {
      S.pq = "";
      draw(1);
      $("pp").focus();
    },
    pgo() {
      S.pi = 0;
      go("pax");
    },
    country() {
      open(
        `<div class="sk2">${hd("¿En qué país estás?")}<p class="fine">Cambia tu ciudad de salida, tu residencia y los bancos disponibles. Los precios siguen en USD.</p></div>${Object.entries(
          LAND,
        )
          .map(
            ([k, x]) =>
              `<button class="pk" data-land="${k}" aria-pressed="${k == S.country}"><img src="a/f-${k}.png" alt=""><span><b>${x[0]}</b></span>${k == S.country ? I("check", 28) : ""}</button>`,
          )
          .join("")}`,
        1,
      );
    },
    home() {
      if (S.bought)
        S = {
          ...fresh(),
          recent: S.recent,
          country: S.country,
          fav: S.fav,
          trips: S.trips,
          pref: S.pref,
          user: S.user,
          log: S.log,
          country: S.country,
          from: S.from,
          dest: S.dest,
          ci: S.country,
        };
      S.find = 0;
      S.ret = "";
      if (S.promo) {
        S.promo = "";
        S.sel = { ida: "", vuelta: "" };
        S.go = S.back = "";
      }
      go("home");
    },
    find() {
      S.q = "";
      S.find = 1;
      go("find");
      $("fq").focus();
    },
    wipe() {
      S.q = "";
      $("fq").value = "";
      $("fx").hidden = true;
      $("fr").innerHTML = results();
      $("fq").focus();
    },
    no() {
      toast("Esta sección no está en el prototipo.");
    },
    cancel() {
      go("home");
      toast("Búsqueda cancelada. Tus datos siguen guardados.");
    },
    back() {
      const u = {
        trips: "acc",
        pd: "acc",
        av: "acc",
        ax: "acc",
        pv: "acc",
        ar: "acc",
        lg: "acc",
        doc: "lg",
        tix: S.tb,
        ck1: "trips",
        ck2: S.ck && S.ck.one ? "bp" : "ck1",
        ck3: "ck2",
        bp: "trips",
      }[S.v];
      if (
        S.v == "pd" &&
        !D.open &&
        ["n", "a", "doc", "mail", "tel", "dt", "pa", "as"].some((k) => $("u-" + k).value.trim() != S.user[k])
      )
        return open(
          hd("Tenés cambios sin guardar") +
            `<p style="margin-bottom:16px">Si salís ahora, se pierden.</p><button class="btn" data-a="x"><span>SEGUIR EDITANDO</span>${I("edit")}</button><button class="lnk dl" data-a="pdno">Salir sin guardar</button>`,
        );
      if (u) {
        back1 = 1;
        return go(u);
      }
      if (S.v == "help") {
        back1 = 1;
        const y = S.hs;
        go(S.hv);
        $("m").scrollTop = y;
        return;
      }
      if (S.ret && (S.v == "pdet" || (S.v == "cal" && S.find) || (S.v == "list" && S.leg == legs()[0]))) {
        back1 = 1;
        return ACT.favs();
      }
      const b = {
        cal: S.find ? "find" : "home",
        find: "home",
        pdet: "promos",
        det: "list",
        method: "pax",
        card: "method",
      }[S.v];
      back1 = 1;
      if (S.v == "list" && legs().indexOf(S.leg) > 0) {
        S.leg = legs()[legs().indexOf(S.leg) - 1];
        S.air = "";
        return go("list");
      }
      if (S.v == "pax" && S.pi) {
        S.pi--;
        return go("pax");
      }
      if (b == "promos") return ACT.promos();
      if (S.v == "find" || (S.v == "cal" && !S.find)) S.find = 0;
      go(b || (S.v == "pax" ? (S.promo ? "pdet" : "list") : "home"));
    },
    clear() {
      if (S.leg == "ida") S.go = S.back = "";
      else setDate(S.leg, "");
      draw(1);
    },
    calok() {
      if (S.leg[0] == "m") {
        const i = +S.leg[1],
          n = S.tr[i + 1];
        if (!S.tr[i].d) return toast("Elegí la fecha del tramo " + (i + 1) + ".");
        S.err = null;
        return n && n.b && !n.d ? openCal("m" + (i + 1)) : go("home");
      }
      if (S.leg == "ida") {
        if (!S.go) return toast("Elegí la fecha de ida.");
        if (S.kind != "ow" && !S.back) return openCal("vuelta");
      } else if (!S.back) return toast("Elegí la fecha de vuelta.");
      S.find ? search() : go("home");
    },
    leg() {
      if (!S.sel[S.leg]) return toast("Elegí un vuelo para continuar.");
      const n = nextLeg(S.leg);
      if (n) {
        S.leg = n;
        S.air = "";
        go("list");
      } else {
        S.pi = 0;
        go("pax");
      }
    },
    addT() {
      const l = S.tr[S.tr.length - 1];
      S.tr.push({ a: l.b, b: "", d: "" });
      S.err = null;
      draw(1);
      const q = document.querySelector(".trm:last-of-type");
      q.classList.add("new");
      q.scrollIntoView({ block: "center", behavior: "smooth" });
      $("b-b" + (S.tr.length - 1)).focus({ preventScroll: true });
    },
    undo() {
      S.tr = JSON.parse(S.was);
      draw(1);
      toast("Listo, volvió el tramo.");
    },
    filter() {
      open(
        hd("Ordenar y filtrar") +
          `<div class="rad" style="flex-direction:column;gap:18px;margin:8px 0;padding:0 8px">${[
            ["", "Por horario"],
            ["precio", "Por precio"],
            ["dur", "Por duración"],
          ]
            .map(
              (x) =>
                `<label><input type="radio" name="so" value="${x[0]}" ${S.sort == x[0] ? "checked" : ""}>${x[1]}</label>`,
            )
            .join(
              "",
            )}</div><div style="padding:8px"><label for="fa1" style="font-weight:700;line-height:33.6px">Aerolínea</label>${sel("fa1", ["Todas", ...new Set(DATA[S.leg].map((f) => AIR[f.al]))], AIR[S.air], "", "n")}</div><label class="ck" style="padding:8px"><input type="checkbox" id="fd1" ${S.direct ? "checked" : ""}>Solo vuelos directos</label><label class="ck" style="padding:8px"><input type="checkbox" id="fb1" ${S.bagf ? "checked" : ""}>Con valija incluida</label><button class="btn" data-a="x"><span>VER VUELOS</span>${I("arrow_forward_ios")}</button>`,
      );
    },
    nofil() {
      S.air = "";
      S.direct = S.bagf = false;
      draw();
    },
    share() {
      toast("Compartir no está disponible en el prototipo.");
    },
    dl() {
      toast("Descarga simulada: no se genera ningún archivo.");
    },
    terms() {
      open(
        hd("Normas y Condiciones") +
          picked()
            .map((f) => `<div class="bub"><b>${LI(legOf(f.id)).n}</b><br>${ref(f)}. ${chg(f)}. ${bagT(f)}.</div>`)
            .join(""),
      );
    },
    paxok() {
      let first;
      for (const [k, t] of [
        ["n", "el nombre"],
        ["a", "el apellido"],
        ["doc", "el número de documento"],
        ["tel", "el teléfono"],
      ]) {
        const e = $(k),
          box = e.closest(".f"),
          bad = !e.value.trim();
        box.querySelector(".er")?.remove();
        e.setAttribute("aria-invalid", bad);
        if (bad) {
          first ??= e;
          e.setAttribute("aria-describedby", "e-" + k);
          box.insertAdjacentHTML("beforeend", `<p class="er" id="e-${k}">Falta completar ${t}.</p>`);
        }
      }
      if (first) {
        first.focus();
        return;
      }
      if (S.pi < S.pax - 1) {
        S.pi++;
        go("pax");
      } else go("method");
    },
    pay() {
      if (banks().length > 1 && !banks().includes(S.bk)) {
        $("be").textContent = "Elegí el banco que emitió tu tarjeta.";
        $("bk").focus();
        return;
      }
      if (!$("tc").checked) {
        $("te").textContent = "Para pagar, aceptá los términos y condiciones.";
        $("tc").focus();
        return;
      }
      S.code = "VG" + Math.random().toString(36).slice(2, 6).toUpperCase().padEnd(4, "7");
      go("proc");
      tm = setTimeout(() => {
        addTrip();
        go("done");
      }, 3800);
    },
    tix() {
      S.tid = S.trips[0].id;
      S.tab = S.trips[0].legs[0].k;
      S.tb = "done";
      go("tix");
    },
    acc() {
      S.find = 0;
      S.ret = "";
      go("acc");
    },
    trips() {
      go("trips");
    },
    pd() {
      go("pd");
    },
    av() {
      go("av");
    },
    ax() {
      go("ax");
    },
    pv() {
      go("pv");
    },
    ar() {
      go("ar");
    },
    lg() {
      go("lg");
    },
    save() {
      let first;
      for (const [k, t] of [
        ["n", "tu nombre"],
        ["a", "tu apellido"],
        ["doc", "tu número de documento"],
        ["mail", "un correo válido"],
        ["tel", "tu teléfono"],
      ]) {
        const e = $("u-" + k),
          x = e.closest(".f"),
          bad = !e.value.trim() || (k == "mail" && !/^\S+@\S+\.\S+$/.test(e.value.trim()));
        x.querySelector(".er")?.remove();
        e.setAttribute("aria-invalid", bad);
        if (bad) {
          first ??= e;
          e.setAttribute("aria-describedby", "eu-" + k);
          x.insertAdjacentHTML("beforeend", `<p class="er" id="eu-${k}">Falta completar ${t}.</p>`);
        }
      }
      if (first) return first.focus();
      for (const k of ["n", "a", "doc", "mail", "tel"]) S.user[k] = $("u-" + k).value.trim();
      S.user.dt = $("u-dt").value;
      S.user.pa = $("u-pa").value;
      S.user.as = $("u-as").value;
      back1 = 1;
      go("acc");
      toast("Datos guardados. Los usamos para completar tu próxima compra.");
    },
    ck2() {
      if (!S.ck.sel.length) return toast("Elegí al menos un pasajero.");
      const c = S.ck;
      for (const i in c.seats) if (!c.sel.includes(+i)) delete c.seats[i];
      suggest();
      c.cur = c.sel[0];
      go("ck2");
    },
    ck3() {
      go("ck3");
    },
    ckok() {
      if (!$("hz").checked) {
        $("he").textContent = "Para seguir, confirmá que no llevás materiales peligrosos.";
        $("hz").focus();
        return;
      }
      const c = S.ck,
        t = tripBy(c.id);
      t.ci[c.k] = { ...t.ci[c.k], ...c.seats };
      put("vg-trips", S.trips);
      S.tid = c.id;
      S.bk1 = c.k;
      S.px0 = c.sel[0];
      S.okc = 1;
      window.medirCheckin?.();
      go("bp");
      S.okc = 0;
    },
    seat1() {
      const t = tripBy(S.tid);
      S.ck = { one: 1, id: S.tid, k: S.bk1, sel: [S.px0], seats: { [S.px0]: t.ci[S.bk1][S.px0] }, cur: S.px0 };
      go("ck2");
    },
    win() {
      prefSeat("AF");
    },
    ais() {
      prefSeat("CD");
    },
    keep() {
      toast("Guardado simulado: no se descarga ningún archivo.");
    },
    out() {
      open(
        hd("¿Cerrar sesión?") +
          `<p style="margin-bottom:16px">En este prototipo la sesión es simulada, así que no hay una cuenta real para cerrar. Tus viajes y favoritos siguen en este dispositivo.</p><button class="btn" data-a="x"><span>ENTENDIDO</span>${I("check")}</button>`,
      );
    },
    mine() {
      open(
        hd("Tus datos en la app") +
          `<div class="bub"><b>Datos personales</b><br>${esc(S.user.n + " " + S.user.a)}<br>${esc(S.user.dt + " " + S.user.doc)}<br>${esc(S.user.mail)}<br>${esc(S.user.tel)}</div><div class="bub"><b>Viajes</b><br>${trips()
            .map((t) => tname(t) + ", código " + t.id)
            .join(
              "<br>",
            )}</div><div class="bub"><b>Favoritos</b><br>${S.fav.length ? S.fav.length + " guardados" : "Ninguno"}</div>`,
      );
    },
    wipeQ() {
      open(
        hd("¿Borrar tus datos?") +
          `<p style="margin-bottom:16px">Se borran de este dispositivo tus viajes, favoritos, conversación y preferencias. No se puede deshacer.</p><button class="btn" data-a="x"><span>NO, CONSERVARLOS</span>${I("check")}</button><button class="lnk dl" data-a="wipeAll">Sí, borrar todo</button>`,
      );
    },
    wipeAll() {
      try {
        ["vg-fav", "vg-trips", "vg-pref"].forEach((k) => localStorage.removeItem(k));
      } catch {}
      D.close();
      S = { ...fresh(), v: "pv" };
      prefs();
      back1 = 1;
      go("acc");
      toast("Listo, borramos tus datos de este dispositivo.");
    },
  };
  document.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    const x = b.dataset;
    if (x.a) ACT[x.a]();
    else if (x.cal) {
      S.find = 0;
      openCal(x.cal);
    } else if (x.leg) {
      if (S.v == "cal") {
        S.leg = x.leg;
        if (S.kind == "mu") return openCal(x.leg);
        draw(1);
      } else if (x.leg[0] == "m") {
        const L = legs(),
          i = L.indexOf(x.leg),
          f = L.findIndex((l) => !S.sel[l]);
        if (f >= 0 && i > f) return toast("Primero elegí el vuelo del tramo " + (f + 1) + ".");
        if (x.leg != S.leg) {
          back1 = i < L.indexOf(S.leg);
          S.leg = x.leg;
          S.air = "";
          go("list");
        }
      } else openCal(x.leg);
    } else if (x.sw) {
      const t = S.tr[x.sw],
        n = S.tr[+x.sw + 1],
        o = t.b;
      [t.a, t.b] = [t.b, t.a];
      if (n && n.a == o && n.b != t.b) n.a = t.b;
      S.sel = {};
      S.err = null;
      draw(1);
      const q = document.querySelector(`[data-sw="${x.sw}"]`);
      q.focus();
      q.classList.add("spin");
    } else if (x.rm) {
      S.was = JSON.stringify(S.tr);
      S.err = null;
      const i = +x.rm,
        q = b.closest(".trm"),
        end = () => {
          const [t] = S.tr.splice(i, 1),
            n = S.tr[i],
            v = S.tr[i - 1];
          if (n && v && n.a == t.b && v.b != n.b) n.a = v.b;
          S.sel = {};
          draw(1);
          document.querySelector(".addt")?.focus({ preventScroll: true });
          toast("Quitaste el tramo " + (i + 1) + ".", "undo", "Deshacer");
        };
      q.classList.add("out");
      still() ? end() : setTimeout(end, 220);
    } else if (x.px) {
      const w = S.pax;
      S.pax = Math.min(6, Math.max(1, S.pax + +x.px));
      if (w == S.pax)
        toast(w == 6 ? "Podés comprar hasta 6 pasajes por vez." : "Tiene que viajar al menos una persona.");
      if (S.v == "pdet") {
        draw(1);
        document.querySelector(`[data-px="${x.px}"]`).focus();
      } else $("px").textContent = S.pax;
      bump($("px"));
    } else if (x.mo) {
      const c = P(S.cal);
      S.cal = iso(c.getFullYear(), c.getMonth() + +x.mo, 1);
      draw(1);
      document.querySelector(`[data-mo="${x.mo}"]`).focus();
      document.querySelector(".wk").classList.add(x.mo > 0 ? "nx" : "pv");
    } else if (x.d) {
      $("toast").textContent = "";
      setDate(S.leg, x.d);
      draw(1);
      const q = document.querySelector(`[data-d="${x.d}"]`);
      q?.focus();
      bump(q);
    } else if (x.pk) picker(x.pk);
    else if (x.pick) {
      setPlace(x.w, x.pick);
      D.close();
      draw(1);
      $("b-" + x.w)?.focus();
    } else if (x.land) {
      S.country = S.ci = x.land;
      S.bk = "";
      S.br = "visa";
      setPlace(
        "from",
        Object.keys(DEST).find((k) => DEST[k][3] == x.land),
      );
      D.close();
      draw(1);
      document.querySelector(".ctry")?.focus();
      toast("País: " + LAND[x.land][0] + ". Salís desde " + DEST[S.from][0] + ".");
    } else if (x.br) {
      S.br = x.br;
      S.bk = "";
      draw(1);
      document.querySelector(`[data-br=${x.br}]`).focus();
    } else if (x.th) {
      const n = DEST[x.th][0];
      S.pq = S.pq == n ? "" : n;
      draw(1);
      const t = document.querySelector(`[data-th=${x.th}]`);
      t.focus({ preventScroll: true });
      t.scrollIntoView({ inline: "center", block: "nearest" });
    } else if (x.chip) {
      S.chip = x.chip;
      draw(1);
      const c = document.querySelector(`[data-chip=${x.chip}]`);
      c.focus();
      c.scrollIntoView({ inline: "center", block: "nearest" });
    } else if (x.deal) {
      const d = deal(x.deal);
      Object.assign(S, {
        promo: x.deal,
        dest: x.deal,
        kind: "rt",
        go: d.go,
        back: d.back,
        sel: { ida: "ip", vuelta: "vp" },
      });
      go("pdet");
    } else if (x.dest) choose(x.dest);
    else if (x.det) {
      S.det = x.det;
      go("det");
    } else if (x.st) {
      const c = S.ck;
      c.seats[c.cur] = x.st;
      const y = $("m").scrollTop;
      draw(1);
      $("m").scrollTop = y;
      const q = document.querySelector(`[data-st="${x.st}"]`);
      q.focus({ preventScroll: true });
      bump(q);
    } else if (x.cp) {
      S.ck.cur = +x.cp;
      if (x.to) {
        back1 = 1;
        go("ck2");
      } else {
        draw(1);
        document.querySelector(`[data-cp="${x.cp}"]`).focus({ preventScroll: true });
      }
    } else if (x.ck) {
      const [id, k] = x.ck.split("|"),
        t = tripBy(id);
      S.ck = { id, k, sel: left(t, k), seats: {}, cur: 0 };
      S.tid = id;
      go("ck1");
    } else if (x.bp) {
      const [id, k] = x.bp.split("|");
      S.tid = id;
      S.bk1 = k;
      S.px0 = 0;
      go("bp");
    } else if (x.bpx) {
      S.px0 = +x.bpx;
      draw(1);
      document.querySelector("[role=tab][aria-selected=true]").focus();
    } else if (x.tk) {
      S.tid = x.tk;
      S.tab = tripBy(x.tk).legs[0].k;
      S.tb = "trips";
      go("tix");
    } else if (x.sz) {
      S.pref.size = +x.sz;
      prefs();
      draw(1);
      document.querySelector(`[data-sz="${x.sz}"]`).focus();
    } else if (x.doc) {
      S.doc = x.doc;
      go("doc");
    } else if (x.rv) {
      const t = tripBy(x.rv);
      open(
        hd("¿Revocar la compra?") +
          `<p style="margin-bottom:16px">Se cancelan todos los vuelos de ${tname(t)} y te devolvemos ${usd(refund(t))}. No se puede deshacer.</p><button class="btn" data-a="x"><span>NO, CONSERVAR MI VIAJE</span>${I("check")}</button><button class="lnk dl" data-rvok="${t.id}">Sí, revocar la compra</button>`,
      );
    } else if (x.rvok) {
      const t = tripBy(x.rvok);
      t.cx = "AR-" + Math.random().toString(36).slice(2, 7).toUpperCase();
      put("vg-trips", S.trips);
      D.close();
      draw(1);
      toast("Solicitud " + t.cx + " registrada. Es una simulación: no hay dinero real.");
    } else if (x.like) like(x.like, b);
    else if (x.open) openF(x.open);
    else if (x.fc) {
      S.fchip = x.fc;
      draw(1);
      const c = document.querySelector(`[data-fc=${x.fc}]`);
      c.focus();
      c.scrollIntoView({ inline: "center", block: "nearest" });
      $("m").classList.add("sw1");
      setTimeout(() => $("m").classList.remove("sw1"), 450);
    } else if (x.pay) {
      S.pay = x.pay;
      if (!brands().includes(S.br)) S.br = "visa";
      go("card");
    } else if (x.tab) {
      S.tab = x.tab;
      draw(1);
      document.querySelector("[role=tab][aria-selected=true]").focus();
    } else if (x.q) askIt(x.q);
    else if (x.ch) {
      S.sel[S.leg] = x.ch;
      S.air = "";
      S.direct = S.bagf = false;
      D.close();
      S.v == "help" ? ((back1 = 1), go(S.hv)) : draw(1);
      toast("Marqué el vuelo de las " + find(x.ch).h + ". Podés cambiarlo; todavía no se paga nada.");
    }
  });
  document.addEventListener("change", (e) => {
    const t = e.target;
    if (t.name == "kind") {
      S.kind = t.value;
      S.sel = {};
      S.promo = "";
      if (S.kind == "mu") {
        if (!S.tr)
          S.tr = [
            { a: S.from, b: S.dest, d: S.go },
            { a: S.dest, b: "", d: "" },
          ];
        if (S.v == "cal") {
          S.leg = "m0";
        }
      } else if (!LEG2.includes(S.leg) || S.kind == "ow") S.leg = "ida";
      draw(1);
      $("m").classList.add("sw1");
      setTimeout(() => $("m").classList.remove("sw1"), 400);
      document.querySelector(`[value=${S.kind}]`).focus();
    } else if (t.id == "ci") {
      S.ci = landOf(t.value);
      if (!brands().includes(S.br)) S.br = "visa";
      S.bk = "";
      draw(1);
      $("ci").focus();
    } else if (t.id == "bk") {
      S.bk = t.value;
      $("be").textContent = "";
    } else if (t.id == "pa") {
      S.people[S.pi].pa = t.value;
      draw(1);
      $("pa").focus();
    } else if (t.id == "cc") S.people[S.pi].cc = t.value;
    else if (t.name == "fl") {
      const n = !S.sel[S.leg];
      S.sel[S.leg] = t.value;
      $("run").innerHTML = run();
      bump($("run").querySelector("b"));
      if (n) bump(document.querySelector(".cta .btn"));
      document.querySelectorAll(".ms [aria-current]").forEach((q) => {
        if (!q.querySelector("svg")) q.querySelector("small").insertAdjacentHTML("beforeend", I("check", 16));
      });
    } else if (t.name == "so") {
      S.sort = t.value;
      draw();
    } else if (t.id == "fa1") {
      S.air = Object.keys(AIR).find((k) => AIR[k] == t.value) || "";
      draw(1);
    } else if (t.id == "fd1") {
      S.direct = t.checked;
      draw(1);
    } else if (t.id == "fb1") {
      S.bagf = t.checked;
      draw(1);
    } else if (t.id == "cq") S.cq = t.value;
    else if (t.id == "as" || t.id == "dt") S.people[S.pi][t.id] = t.value;
    else if (t.name == "cp") {
      const i = +t.value,
        c = S.ck;
      c.sel = t.checked ? [...c.sel, i].sort() : c.sel.filter((q) => q != i);
    } else if (t.dataset.pf) {
      S.pref[t.dataset.pf] = t.checked;
      prefs();
    } else if (t.id == "hz") $("he").textContent = "";
    else if (t.id == "tc") $("te").textContent = "";
    else if (t.id == "reg") {
      S.people[S.pi] = t.checked
        ? {
            reg: 1,
            n: S.user.n,
            a: S.user.a,
            as: S.user.as,
            dt: S.user.dt,
            doc: S.user.doc,
            tel: S.user.tel,
            pa: S.user.pa,
          }
        : {};
      draw(1);
      $("reg").focus();
    }
  });
  document.addEventListener("input", (e) => {
    const k = e.target.dataset.k;
    if (k) S.people[S.pi][k] = e.target.value;
    if (e.target.id == "qa") document.querySelector(".sbt").disabled = !e.target.value.trim();
    if (e.target.id == "pq") $("pl").innerHTML = pkList(e.target.dataset.w, e.target.value);
    if (e.target.id == "pp") {
      S.pq = e.target.value;
      $("px2").hidden = !S.pq;
      $("plist").innerHTML = plist();
      const m = $("m"),
        y = Math.round(document.querySelector(".hero").getBoundingClientRect().height);
      if (m.scrollTop != y) m.scrollTop = y;
      document
        .querySelectorAll("[data-th]")
        .forEach((b) => b.setAttribute("aria-pressed", norm(S.pq.trim()) == norm(DEST[b.dataset.th][0])));
    }
    if (e.target.id == "fq") {
      S.q = e.target.value;
      $("fx").hidden = !S.q;
      $("fr").innerHTML = results();
    }
  });
  document.addEventListener("submit", (e) => {
    e.preventDefault();
    if (e.target.id == "fa") askIt($("qa").value);
    if (e.target.id == "ff") {
      const h = hits();
      if (h.length == 1) choose(h[0]);
      else document.querySelector(".ds")?.focus();
    }
    if (e.target.id == "fp2") $("pp").blur();
    if (e.target.id == "cup") toast("En este prototipo no hay cupones activos.");
  });
  D.addEventListener("click", (e) => {
    if (e.target == D) D.close();
  });
  // 4 segundos en total: 3,55 de logo y 0,45 de salida. Espera a que la pantalla esté visible
  const intro = () => {
    const e = $("sp0");
    if (!e) return;
    let t;
    const end = () => {
      clearTimeout(t);
      if (!e.isConnected || e.classList.contains("bye")) return;
      if (still()) return e.remove();
      e.classList.add("bye");
      $("app").classList.add("go");
      setTimeout(() => {
        e.remove();
        $("app").classList.remove("go");
      }, 450);
    };
    e.onclick = end;
    const run = () => {
      e.classList.remove("wait");
      t = setTimeout(
        end,
        still() ? 2500 : Math.max(0, 3550 - (e.getAnimations({ subtree: true })[0]?.currentTime || 0)),
      );
    };
    if (document.hidden) {
      e.classList.add("wait");
      document.addEventListener("visibilitychange", run, { once: true });
    } else run();
  };
  const start = (d) => {
    if (d?.v) {
      S = { ...fresh(), ...d, user: { ...USER, ...d.user } };
      if ("ck1 ck2 ck3 bp tix".split(" ").includes(S.v) && !S.trips.length) S.v = "acc";
      if (S.v == "load") S.v = "home";
      if (S.v == "proc") S.v = "card";
      S.ty = "";
      if (!Array.isArray(S.fav)) S.fav = loadF();
      if (!DEST[S.dest] || !DEST[S.from] || (S.kind == "mu" && !S.tr)) S = fresh();
    }
    prefs();
    draw(1);
    intro();
  };
  window.claude?.hot?.snapshot?.(() => ({
    ...S,
    user: { n: S.user.n, a: S.user.a },
    people: S.people.map((p) => ({ n: p?.n, a: p?.a })),
  }));
  window.claude?.hot?.ready ? window.claude.hot.ready(start) : start(window.claude?.hot?.data);
}
