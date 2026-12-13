// ==UserScript==
// @name         WME Circle
// @namespace    https://github.com/Autotourist/WME-Circle
// @version      2026.12.13.1
// @license      GPL-3.0-or-later
// @author       Autotourist
// @description  Visual assistant for checking Junction Boxes in Waze Map Editor
// @match               https://www.waze.com/*/editor*
// @match               https://www.waze.com/editor*
// @match               https://beta.waze.com/*/editor*
// @match               https://beta.waze.com/editor*
// @icon         data:image/svg+xml;charset=utf-8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'><rect width='64' height='64' rx='14' fill='%231e88e5'/><text x='32' y='34' dominant-baseline='central' text-anchor='middle' fill='white' font-family='sans-serif' font-size='34' font-weight='bold'>Ат</text></svg>
// @grant        none
// ==/UserScript==

(function() {
    'use strict';

    const COLOR_MAIN = "#00FF00";
    const COLOR_ACCENT = "#FF5722";
    const OVERLAY_ID = "wme-full-circle-overlay";

    // Локализация
    const translations = {
        en: {
            tabName: "Circle",
            title: "WME Circle Controls",
            rotation: "Rotation",
            scale: "Scale",
            footer: "Circle is fixed in the center.",
            labelText: "Check Intersection",
            moreScripts: "More scripts by Autotourist ↗",
            profileUrl: "https://greasyfork.org/en/users/1670546-autotourist",
            dir: "ltr"
        },
        ru: {
            tabName: "Круг",
            title: "Управление кругом",
            rotation: "Вращение",
            scale: "Масштаб",
            footer: "Круг зафиксирован в центре экрана.",
            labelText: "Перекрёсток проверки",
            moreScripts: "Другие скрипты от Autotourist ↗",
            profileUrl: "https://greasyfork.org/ru/users/1670546-autotourist",
            dir: "ltr"
        },
        he: {
            tabName: "עיגול",
            title: "בקרת עיגול WME",
            rotation: "סיבוב",
            scale: "קנה מידה",
            footer: "העיגול מקובע למרכז המסך.",
            labelText: "צומת בדיקה",
            moreScripts: "סקריפטים נוספים מאת Autotourist ↗",
            profileUrl: "https://greasyfork.org/en/users/1670546-autotourist",
            dir: "rtl"
        }
    };

    // Безопасное определение языка
    function getLanguage() {
        try {
            let locale = 'en';
            if (typeof I18n !== 'undefined' && I18n.currentLocale) {
                locale = I18n.currentLocale().split('-')[0].toLowerCase();
            } else if (typeof W !== 'undefined' && W.I18n && typeof W.I18n.currentLocale === 'function') {
                locale = W.I18n.currentLocale().split('-')[0].toLowerCase();
            } else {
                locale = (navigator.language || navigator.userLanguage).split('-')[0].toLowerCase();
            }
            return translations[locale] ? locale : 'en';
        } catch (error) {
            return 'en';
        }
    }

    let t = translations['en'];

    let settings = {
        rotation: 0,
        scale: 100
    };

    function getId(id) { return document.getElementById(id); }

    function injectStyles() {
        if (getId(OVERLAY_ID + "-style")) return;
        const style = document.createElement('style');
        style.id = OVERLAY_ID + "-style";
        style.innerHTML = `
            #${OVERLAY_ID} {
                position: absolute;
                top: 50%;
                left: 50%;
                transform: translate(-50%, -50%);
                z-index: 10000;
                pointer-events: none;
            }
            .wme-circle-canvas {
                width: 400px;
                height: 400px;
                display: flex;
                align-items: center;
                justify-content: center;
                transition: transform 0.05s linear;
            }
            .circle-label {
                font-family: "Open Sans", Arial, sans-serif;
                font-size: 13px;
                font-weight: bold;
                fill: ${COLOR_ACCENT};
                paint-order: stroke;
                stroke: #000;
                stroke-width: 0.6px;
            }
        `;
        document.head.appendChild(style);
    }

    function drawCircle() {
        let container = getId(OVERLAY_ID);
        if (!container) {
            container = document.createElement('div');
            container.id = OVERLAY_ID;
            document.body.appendChild(container);
        }

        const size = 400;
        const center = size / 2;
        const radius = 150;

        const getSectorPath = (startAngle) => {
            const startRad = (startAngle - 15) * Math.PI / 180;
            const endRad = (startAngle + 15) * Math.PI / 180;
            const x1 = center + radius * Math.cos(startRad);
            const y1 = center + radius * Math.sin(startRad);
            const x2 = center + radius * Math.cos(endRad);
            const y2 = center + radius * Math.sin(endRad);
            return `M ${center} ${center} L ${x1} ${y1} A ${radius} ${radius} 0 0 1 ${x2} ${y2} Z`;
        };

        container.innerHTML = `
            <div class="wme-circle-canvas" style="transform: rotate(${settings.rotation}deg) scale(${settings.scale / 100});">
                <svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
                    <circle cx="${center}" cy="${center}" r="${radius}" fill="none" stroke="${COLOR_MAIN}" stroke-width="2" />

                    <g fill="${COLOR_MAIN}" opacity="0.3">
                        <path d="${getSectorPath(90)}" />
                        <path d="${getSectorPath(180)}" />
                        <path d="${getSectorPath(270)}" />
                    </g>

                    <g>
                        <line x1="${center}" y1="${center}" x2="${center + radius}" y2="${center}"
                              stroke="${COLOR_ACCENT}" stroke-width="4" stroke-opacity="1" />

                        <path d="M ${center + radius} ${center - 10} L ${center + radius + 15} ${center} L ${center + radius} ${center + 10}"
                              fill="none" stroke="${COLOR_ACCENT}" stroke-width="3" />

                        <text x="${center + 20}" y="${center - 10}" class="circle-label"
                              text-anchor="${t.dir === 'rtl' ? 'end' : 'start'}"
                              dx="${t.dir === 'rtl' ? '110' : '0'}">
                            ${t.labelText}
                        </text>
                    </g>

                    <circle cx="${center}" cy="${center}" r="4" fill="${COLOR_ACCENT}" />
                </svg>
            </div>
        `;
    }

    function updateView() {
        const el = document.querySelector('.wme-circle-canvas');
        if (el) {
            el.style.transform = `rotate(${settings.rotation}deg) scale(${settings.scale / 100})`;
        }
    }

    function getTabHTML() {
        return `
            <div style="padding: 10px; font-family: 'Open Sans', sans-serif; direction: ${t.dir}; text-align: ${t.dir === 'rtl' ? 'right' : 'left'};">
                <b style="font-size: 14px;">${t.title}</b>
                <hr style="margin: 10px 0;">
                <div style="margin-bottom: 15px;">
                    <label>${t.rotation}: <span id="circle_rot_val">${settings.rotation}</span>°</label>
                    <input type="range" id="circle_rot_slider" min="0" max="360" value="${settings.rotation}" style="width:100%;">
                </div>
                <div>
                    <label>${t.scale}: <span id="circle_scale_val">${settings.scale}</span>%</label>
                    <input type="range" id="circle_scale_slider" min="20" max="400" value="${settings.scale}" style="width:100%;">
                </div>
                <p style="font-size:10px; color:#666; margin-top:15px;">${t.footer}</p>
                <div style="margin-top:14px; padding-top:10px; border-top:1px solid #e0e0e0; text-align:center; font-size:11.5px;">
                    <a id="circle_author_link" href="${t.profileUrl}" target="_blank" rel="noopener noreferrer" style="color:#1e88e5; text-decoration:none; font-weight:500;">${t.moreScripts}</a>
                </div>
            </div>
        `;
    }

    function initTabEvents() {
        $('#circle_rot_slider').on('input', function() {
            settings.rotation = this.value;
            $('#circle_rot_val').text(this.value);
            updateView();
        });
        $('#circle_scale_slider').on('input', function() {
            settings.scale = this.value;
            $('#circle_scale_val').text(this.value);
            updateView();
        });
        $('#circle_author_link').hover(
            function() { $(this).css('text-decoration', 'underline'); },
            function() { $(this).css('text-decoration', 'none'); }
        );
    }

    function injectTab() {
        var userTabs = document.getElementById('user-info');
        if (!userTabs) return setTimeout(injectTab, 500);

        var navTabs = userTabs.getElementsByClassName('nav-tabs')[0];
        var tabContent = userTabs.getElementsByClassName('tab-content')[0];

        if (!navTabs || !tabContent) return setTimeout(injectTab, 500);

        if (document.getElementById('sidepanel-circle')) return;

        var newtab = document.createElement('li');
        newtab.innerHTML = `<a href="#sidepanel-circle" data-toggle="tab" title="${t.tabName}">${t.tabName}</a>`;
        navTabs.appendChild(newtab);

        var addon = document.createElement('div');
        addon.id = "sidepanel-circle";
        addon.className = "tab-pane";
        addon.innerHTML = getTabHTML();
        tabContent.appendChild(addon);

        initTabEvents();
    }

    function init() {
        t = translations[getLanguage()];
        injectStyles();
        drawCircle();
        injectTab();
        console.log("WME Circle: Initialized cleanly without WazeWrap.");
    }

    function bootstrap() {
        // Убрали проверку WazeWrap.Ready! Теперь ждем только саму карту Waze.
        if (typeof W !== 'undefined' && W.map && W.model) {
            init();
        } else {
            setTimeout(bootstrap, 500);
        }
    }

    bootstrap();
})();
