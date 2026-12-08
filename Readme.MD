# WME Circle

[![Install from Greasy Fork](https://img.shields.io/badge/Install%20from-Greasy%20Fork-670000?style=for-the-badge&logo=greasyfork&logoColor=white)](https://greasyfork.org/en/scripts/609380-wme-circle)

🌐 **Languages:** [English](#english) | [Русский](#русский)

| Screenshot |
| :---: |
| <a href="https://raw.githubusercontent.com/Autotourist/WME-Circle/a6306cf040266e09f2fe0d9e4d2f5749dc1e240f/WME_Circle.png"><img src="https://raw.githubusercontent.com/Autotourist/WME-Circle/a6306cf040266e09f2fe0d9e4d2f5749dc1e240f/WME_Circle.png" width="100%"></a> |

## English

### 📌 Overview

**WME Circle** is a lightweight, standalone visual assistant for the **Waze Map Editor (WME)**. It overlays a semi-transparent, calibrated circle fixed at the center of your screen to help editors quickly determine whether a **Junction Box (JB)** is required on a roundabout based on exit angles.

> **No external dependencies:** This version runs completely standalone and does **not** require WazeWrap.

### ✨ Features

* **Static Center Overlay:** The calibrated SVG circle stays fixed in the center of the viewport (`pointer-events: none`), so you simply pan the map underneath it to align with the roundabout.
* **Visual Angle Reference:** Includes a main reference circle, an orange-red directional arrow (`Check Intersection`), and three 30° green sectors (at 90°, 180°, and 270°).
* **Built-in Controls:** Adds a dedicated tab (`Circle` / `Круг` / `עיגול`) in the WME left-side panel with:
  * **Rotation:** `0°` – `360°`
  * **Scale:** `20%` – `400%`
* **Automatic Localization:** Detects your WME interface language automatically:
  * **English** (default)
  * **Russian** (`Перекрёсток проверки`)
  * **Hebrew** (`צומת בדיקה`) with full **RTL** layout support
* **Production & Beta Support:** Works on both standard WME and Beta WME.

### 🚀 Installation

1. Install the [Tampermonkey](https://www.tampermonkey.net/) browser extension.
2. Click the button below to install the script from Greasy Fork:

[![Install WME Circle](https://img.shields.io/badge/Install%20Script-Greasy%20Fork-28a745?style=for-the-badge)](https://greasyfork.org/en/scripts/609380-wme-circle)

3. Reload the **Waze Map Editor**.

### 🛠️ Usage (Junction Box Check)

1. Open the WME left-side panel and select the **Circle** tab.
2. Pan the map to align the center of the visual circle with the center of the roundabout.
3. Use the **Scale** slider (20%–400%) to match the roundabout's size at your current zoom level.
4. Use the **Rotation** slider (0°–360%) to point the **orange-red arrow** directly at the specific exit or junction you are checking.
5. Inspect the remaining exits:
   * If **all** other exits fall within the **green sectors**, a Junction Box is usually not mandatory.
   * If **even one** exit falls outside the green sectors, it is recommended to install a Junction Box and configure precise turn instructions.

### 💡 Pro Tip

For roundabouts with irregular or complex shapes, consider using the **WME Perfect Roundabout** script, which can analyze non-standard geometry and help create a matching Junction Box.

### 👤 Author & Version

* **Author:** Autotourist
* **Version:** `2026.06.01`
* **Repository:** [github.com/Autotourist/WME-Circle](https://github.com/Autotourist/WME-Circle)

---

## Русский

### 📌 Описание

**WME Circle** — это лёгкий автономный визуальный помощник для **Waze Map Editor (WME)**. Скрипт накладывает полупрозрачный круг с разметкой в центре экрана, помогая редакторам быстро определить необходимость установки **Junction Box (JB)** на круговых перекрёстках по углам съездов.

> **Без внешних зависимостей:** Данная версия работает полностью автономно и **не требует** установки библиотеки WazeWrap.

### ✨ Возможности

* **Статичный оверлей в центре экрана:** SVG-круг зафиксирован в центре и не перехватывает клики (`pointer-events: none`) — достаточно просто перемещать карту под ним.
* **Удобная разметка углов:** Включает основной контур круга, контрастную стрелку направления («Перекрёсток проверки») и три зелёных сектора по 30° (под углами 90°, 180° и 270°).
* **Панель управления в WME:** Добавляет вкладку (`Круг` / `Circle` / `עיגול`) в левую панель редактора:
  * **Вращение:** от `0°` до `360°`
  * **Масштаб:** от `20%` до `400%`
* **Автоматическая локализация:** Подстраивается под язык интерфейса WME:
  * **Русский** («Перекрёсток проверки»)
  * **Иврит** («צומת בדיקה») с полной поддержкой **RTL**
  * **Английский** (по умолчанию для остальных языков)
* **Поддержка Production и Beta:** Работает как в основном редакторе Waze, так и в Beta WME.

### 🚀 Установка

1. Установите расширение [Tampermonkey](https://www.tampermonkey.net/) для вашего браузера.
2. Нажмите на кнопку ниже, чтобы установить скрипт с Greasy Fork:

[![Установить WME Circle](https://img.shields.io/badge/%D0%A3%D1%81%D1%82%D0%B0%D0%BD%D0%BE%D0%B2%D0%B8%D1%82%D1%8C%20%D1%81%D0%BA%D1%80%D0%B8%D0%BF%D1%82-Greasy%20Fork-28a745?style=for-the-badge)](https://greasyfork.org/ru/scripts/609380-wme-circle)

3. Обновите страницу **Waze Map Editor**.

### 🛠️ Использование (Проверка Junction Box)

1. Откройте вкладку **Круг** в левой панели WME.
2. Переместите карту так, чтобы центр круга совпал с центром круговой развязки.
3. Ползунком **Масштаб** (20%–400%) подгоните размер круга под развязку на текущем уровне зума.
4. Ползунком **Вращение** (0°–360%) направьте **стрелку** точно на проверяемый съезд или перекрёсток.
5. Оцените расположение остальных съездов:
   * Если **все** остальные съезды попадают в **зелёные сектора** — установка JB обычно не обязательна.
   * Если **хотя бы один** съезд выходит за пределы зелёных секторов — рекомендуется установить JB и настроить точные инструкции поворотов.

### 💡 Совет

Для круговых развязок сложной или неправильной формы рекомендуется использовать скрипт **WME Perfect Roundabout**, который умеет оценивать углы на развязках любой формы и помогает создать соответствующий Junction Box.

### 👤 Автор и версия

* **Автор:** Autotourist
* **Версия:** `2026.06.01`
* **Репозиторий:** [github.com/Autotourist/WME-Circle](https://github.com/Autotourist/WME-Circle)
