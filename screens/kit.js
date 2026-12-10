/* Shared logic of the newer screens («Течія»): icons, sample fields, code, dialogs, sheet, toast.
   This page is public, so there are no real inputs: a field is a button, a tap types a sample into it,
   the next tap shows the error, if the field has one. Nothing is entered or sent; the demo state
   (a deactivated or deleted account, read notifications, switches) lives in sessionStorage. */
window.kit = (() => {
  'use strict';
  const ICONS = {
    'caret-left': 'M165.66,202.34a8,8,0,0,1-11.32,11.32l-80-80a8,8,0,0,1,0-11.32l80-80a8,8,0,0,1,11.32,11.32L91.31,128Z',
    'caret-right': 'M181.66,133.66l-80,80a8,8,0,0,1-11.32-11.32L164.69,128,90.34,53.66a8,8,0,0,1,11.32-11.32l80,80A8,8,0,0,1,181.66,133.66Z',
    'eye': 'M247.31,124.76c-.35-.79-8.82-19.58-27.65-38.41C194.57,61.26,162.88,48,128,48S61.43,61.26,36.34,86.35C17.51,105.18,9,124,8.69,124.76a8,8,0,0,0,0,6.5c.35.79,8.82,19.57,27.65,38.4C61.43,194.74,93.12,208,128,208s66.57-13.26,91.66-38.34c18.83-18.83,27.3-37.61,27.65-38.4A8,8,0,0,0,247.31,124.76ZM128,192c-30.78,0-57.67-11.19-79.93-33.25A133.47,133.47,0,0,1,25,128,133.33,133.33,0,0,1,48.07,97.25C70.33,75.19,97.22,64,128,64s57.67,11.19,79.93,33.25A133.46,133.46,0,0,1,231.05,128C223.84,141.46,192.43,192,128,192Zm0-112a48,48,0,1,0,48,48A48.05,48.05,0,0,0,128,80Zm0,80a32,32,0,1,1,32-32A32,32,0,0,1,128,160Z',
    'eye-slash': 'M53.92,34.62A8,8,0,1,0,42.08,45.38L61.32,66.55C25,88.84,9.38,123.2,8.69,124.76a8,8,0,0,0,0,6.5c.35.79,8.82,19.57,27.65,38.4C61.43,194.74,93.12,208,128,208a127.11,127.11,0,0,0,52.07-10.83l22,24.21a8,8,0,1,0,11.84-10.76Zm47.33,75.84,41.67,45.85a32,32,0,0,1-41.67-45.85ZM128,192c-30.78,0-57.67-11.19-79.93-33.25A133.16,133.16,0,0,1,25,128c4.69-8.79,19.66-33.39,47.35-49.38l18,19.75a48,48,0,0,0,63.66,70l14.73,16.2A112,112,0,0,1,128,192Zm6-95.43a8,8,0,0,1,3-15.72,48.16,48.16,0,0,1,38.77,42.64,8,8,0,0,1-7.22,8.71,6.39,6.39,0,0,1-.75,0,8,8,0,0,1-8-7.26A32.09,32.09,0,0,0,134,96.57Zm113.28,34.69c-.42.94-10.55,23.37-33.36,43.8a8,8,0,1,1-10.67-11.92A132.77,132.77,0,0,0,231.05,128a133.15,133.15,0,0,0-23.12-30.77C185.67,75.19,158.78,64,128,64a118.37,118.37,0,0,0-19.36,1.57A8,8,0,1,1,106,49.79,134,134,0,0,1,128,48c34.88,0,66.57,13.26,91.66,38.35,18.83,18.83,27.3,37.62,27.65,38.41A8,8,0,0,1,247.31,131.26Z',
    'check': 'M229.66,77.66l-128,128a8,8,0,0,1-11.32,0l-56-56a8,8,0,0,1,11.32-11.32L96,188.69,218.34,66.34a8,8,0,0,1,11.32,11.32Z',
    'check-circle': 'M173.66,98.34a8,8,0,0,1,0,11.32l-56,56a8,8,0,0,1-11.32,0l-24-24a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35A8,8,0,0,1,173.66,98.34ZM232,128A104,104,0,1,1,128,24,104.11,104.11,0,0,1,232,128Zm-16,0a88,88,0,1,0-88,88A88.1,88.1,0,0,0,216,128Z',
    'circle': 'M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Z',
    'warning-circle': 'M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm-8-80V80a8,8,0,0,1,16,0v56a8,8,0,0,1-16,0Zm20,36a12,12,0,1,1-12-12A12,12,0,0,1,140,172Z',
    'warning': 'M236.8,188.09,149.35,36.22h0a24.76,24.76,0,0,0-42.7,0L19.2,188.09a23.51,23.51,0,0,0,0,23.72A24.35,24.35,0,0,0,40.55,224h174.9a24.35,24.35,0,0,0,21.33-12.19A23.51,23.51,0,0,0,236.8,188.09ZM222.93,203.8a8.5,8.5,0,0,1-7.48,4.2H40.55a8.5,8.5,0,0,1-7.48-4.2,7.59,7.59,0,0,1,0-7.72L120.52,44.21a8.75,8.75,0,0,1,15,0l87.45,151.87A7.59,7.59,0,0,1,222.93,203.8ZM120,144V104a8,8,0,0,1,16,0v40a8,8,0,0,1-16,0Zm20,36a12,12,0,1,1-12-12A12,12,0,0,1,140,180Z',
    'info': 'M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm16-40a8,8,0,0,1-8,8,16,16,0,0,1-16-16V128a8,8,0,0,1,0-16,16,16,0,0,1,16,16v40A8,8,0,0,1,144,176ZM112,84a12,12,0,1,1,12,12A12,12,0,0,1,112,84Z',
    'bell': 'M221.8,175.94C216.25,166.38,208,139.33,208,104a80,80,0,1,0-160,0c0,35.34-8.26,62.38-13.81,71.94A16,16,0,0,0,48,200H88.81a40,40,0,0,0,78.38,0H208a16,16,0,0,0,13.8-24.06ZM128,216a24,24,0,0,1-22.62-16h45.24A24,24,0,0,1,128,216ZM48,184c7.7-13.24,16-43.92,16-80a64,64,0,1,1,128,0c0,36.05,8.28,66.73,16,80Z',
    'gear-six': 'M128,80a48,48,0,1,0,48,48A48.05,48.05,0,0,0,128,80Zm0,80a32,32,0,1,1,32-32A32,32,0,0,1,128,160Zm109.94-52.79a8,8,0,0,0-3.89-5.4l-29.83-17-.12-33.62a8,8,0,0,0-2.83-6.08,111.91,111.91,0,0,0-36.72-20.67,8,8,0,0,0-6.46.59L128,41.85,97.88,25a8,8,0,0,0-6.47-.6A112.1,112.1,0,0,0,54.73,45.15a8,8,0,0,0-2.83,6.07l-.15,33.65-29.83,17a8,8,0,0,0-3.89,5.4,106.47,106.47,0,0,0,0,41.56,8,8,0,0,0,3.89,5.4l29.83,17,.12,33.62a8,8,0,0,0,2.83,6.08,111.91,111.91,0,0,0,36.72,20.67,8,8,0,0,0,6.46-.59L128,214.15,158.12,231a7.91,7.91,0,0,0,3.9,1,8.09,8.09,0,0,0,2.57-.42,112.1,112.1,0,0,0,36.68-20.73,8,8,0,0,0,2.83-6.07l.15-33.65,29.83-17a8,8,0,0,0,3.89-5.4A106.47,106.47,0,0,0,237.94,107.21Zm-15,34.91-28.57,16.25a8,8,0,0,0-3,3c-.58,1-1.19,2.06-1.81,3.06a7.94,7.94,0,0,0-1.22,4.21l-.15,32.25a95.89,95.89,0,0,1-25.37,14.3L134,199.13a8,8,0,0,0-3.91-1h-.19c-1.21,0-2.43,0-3.64,0a8.08,8.08,0,0,0-4.1,1l-28.84,16.1A96,96,0,0,1,67.88,201l-.11-32.2a8,8,0,0,0-1.22-4.22c-.62-1-1.23-2-1.8-3.06a8.09,8.09,0,0,0-3-3.06l-28.6-16.29a90.49,90.49,0,0,1,0-28.26L61.67,97.63a8,8,0,0,0,3-3c.58-1,1.19-2.06,1.81-3.06a7.94,7.94,0,0,0,1.22-4.21l.15-32.25a95.89,95.89,0,0,1,25.37-14.3L122,56.87a8,8,0,0,0,4.1,1c1.21,0,2.43,0,3.64,0a8.08,8.08,0,0,0,4.1-1l28.84-16.1A96,96,0,0,1,188.12,55l.11,32.2a8,8,0,0,0,1.22,4.22c.62,1,1.23,2,1.8,3.06a8.09,8.09,0,0,0,3,3.06l28.6,16.29A90.49,90.49,0,0,1,222.9,142.12Z',
    'trash': 'M216,48H176V40a24,24,0,0,0-24-24H104A24,24,0,0,0,80,40v8H40a8,8,0,0,0,0,16h8V208a16,16,0,0,0,16,16H192a16,16,0,0,0,16-16V64h8a8,8,0,0,0,0-16ZM96,40a8,8,0,0,1,8-8h48a8,8,0,0,1,8,8v8H96Zm96,168H64V64H192ZM112,104v64a8,8,0,0,1-16,0V104a8,8,0,0,1,16,0Zm48,0v64a8,8,0,0,1-16,0V104a8,8,0,0,1,16,0Z',
    'lock-simple': 'M208,80H176V56a48,48,0,0,0-96,0V80H48A16,16,0,0,0,32,96V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V96A16,16,0,0,0,208,80ZM96,56a32,32,0,0,1,64,0V80H96ZM208,208H48V96H208V208Z',
    'google-logo': 'M224,128a96,96,0,1,1-21.95-61.09,8,8,0,1,1-12.33,10.18A80,80,0,1,0,207.6,136H128a8,8,0,0,1,0-16h88A8,8,0,0,1,224,128Z',
    'apple-logo': 'M223.3,169.59a8.07,8.07,0,0,0-2.8-3.4C203.53,154.53,200,134.64,200,120c0-17.67,13.47-33.06,21.5-40.67a8,8,0,0,0,0-11.62C208.82,55.74,187.82,48,168,48a72.2,72.2,0,0,0-40,12.13,71.56,71.56,0,0,0-90.71,9.09A74.63,74.63,0,0,0,16,123.4a127.06,127.06,0,0,0,40.14,89.73A39.8,39.8,0,0,0,83.59,224h87.68a39.84,39.84,0,0,0,29.12-12.57,125,125,0,0,0,17.82-24.6C225.23,174,224.33,172,223.3,169.59Zm-34.63,30.94a23.76,23.76,0,0,1-17.4,7.47H83.59a23.82,23.82,0,0,1-16.44-6.51A111.14,111.14,0,0,1,32,123,58.5,58.5,0,0,1,48.65,80.47,54.81,54.81,0,0,1,88,64h.78A55.45,55.45,0,0,1,123,76.28a8,8,0,0,0,10,0A55.44,55.44,0,0,1,168,64a70.64,70.64,0,0,1,36,10.35c-13,14.52-20,30.47-20,45.65,0,23.77,7.64,42.73,22.18,55.3A105.82,105.82,0,0,1,188.67,200.53ZM128.23,30A40,40,0,0,1,167,0h1a8,8,0,0,1,0,16h-1a24,24,0,0,0-23.24,18,8,8,0,1,1-15.5-4Z',
    'map-pin': 'M128,64a40,40,0,1,0,40,40A40,40,0,0,0,128,64Zm0,64a24,24,0,1,1,24-24A24,24,0,0,1,128,128Zm0-112a88.1,88.1,0,0,0-88,88c0,31.4,14.51,64.68,42,96.25a254.19,254.19,0,0,0,41.45,38.3,8,8,0,0,0,9.18,0A254.19,254.19,0,0,0,174,200.25c27.45-31.57,42-64.85,42-96.25A88.1,88.1,0,0,0,128,16Zm0,206c-16.53-13-72-60.75-72-118a72,72,0,0,1,144,0C200,161.23,144.53,209,128,222Z',
    'device-mobile': 'M176,16H80A24,24,0,0,0,56,40V216a24,24,0,0,0,24,24h96a24,24,0,0,0,24-24V40A24,24,0,0,0,176,16ZM72,64H184V192H72Zm8-32h96a8,8,0,0,1,8,8v8H72V40A8,8,0,0,1,80,32Zm96,192H80a8,8,0,0,1-8-8v-8H184v8A8,8,0,0,1,176,224Z',
    'envelope-simple': 'M224,48H32a8,8,0,0,0-8,8V192a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A8,8,0,0,0,224,48ZM203.43,64,128,133.15,52.57,64ZM216,192H40V74.19l82.59,75.71a8,8,0,0,0,10.82,0L216,74.19V192Z',
    'x': 'M205.66,194.34a8,8,0,0,1-11.32,11.32L128,139.31,61.66,205.66a8,8,0,0,1-11.32-11.32L116.69,128,50.34,61.66A8,8,0,0,1,61.66,50.34L128,116.69l66.34-66.35a8,8,0,0,1,11.32,11.32L139.31,128Z',
    'camera-plus': 'M168,136a8,8,0,0,1-8,8H136v24a8,8,0,0,1-16,0V144H96a8,8,0,0,1,0-16h24V104a8,8,0,0,1,16,0v24h24A8,8,0,0,1,168,136Zm64-56V192a24,24,0,0,1-24,24H48a24,24,0,0,1-24-24V80A24,24,0,0,1,48,56H75.72L87,39.12A16,16,0,0,1,100.28,32h55.44A16,16,0,0,1,169,39.12L180.28,56H208A24,24,0,0,1,232,80Zm-16,0a8,8,0,0,0-8-8H176a8,8,0,0,1-6.66-3.56L155.72,48H100.28L86.66,68.44A8,8,0,0,1,80,72H48a8,8,0,0,0-8,8V192a8,8,0,0,0,8,8H208a8,8,0,0,0,8-8Z',
    'smiley': 'M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216ZM80,108a12,12,0,1,1,12,12A12,12,0,0,1,80,108Zm96,0a12,12,0,1,1-12-12A12,12,0,0,1,176,108Zm-1.07,48c-10.29,17.79-27.4,28-46.93,28s-36.63-10.2-46.92-28a8,8,0,1,1,13.84-8c7.47,12.91,19.21,20,33.08,20s25.61-7.1,33.07-20a8,8,0,0,1,13.86,8Z',
    'export': 'M216,112v96a16,16,0,0,1-16,16H56a16,16,0,0,1-16-16V112A16,16,0,0,1,56,96H80a8,8,0,0,1,0,16H56v96H200V112H176a8,8,0,0,1,0-16h24A16,16,0,0,1,216,112ZM93.66,69.66,120,43.31V136a8,8,0,0,0,16,0V43.31l26.34,26.35a8,8,0,0,0,11.32-11.32l-40-40a8,8,0,0,0-11.32,0l-40,40A8,8,0,0,0,93.66,69.66Z',
    'qr-code': 'M104,40H56A16,16,0,0,0,40,56v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V56A16,16,0,0,0,104,40Zm0,64H56V56h48v48Zm0,32H56a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V152A16,16,0,0,0,104,136Zm0,64H56V152h48v48ZM200,40H152a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V56A16,16,0,0,0,200,40Zm0,64H152V56h48v48Zm-64,72V144a8,8,0,0,1,16,0v32a8,8,0,0,1-16,0Zm80-16a8,8,0,0,1-8,8H184v40a8,8,0,0,1-8,8H144a8,8,0,0,1,0-16h24V144a8,8,0,0,1,16,0v8h24A8,8,0,0,1,216,160Zm0,32v16a8,8,0,0,1-16,0V192a8,8,0,0,1,16,0Z',
    'calendar-blank': 'M208,32H184V24a8,8,0,0,0-16,0v8H88V24a8,8,0,0,0-16,0v8H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM72,48v8a8,8,0,0,0,16,0V48h80v8a8,8,0,0,0,16,0V48h24V80H48V48ZM208,208H48V96H208V208Z',
    'users-three': 'M244.8,150.4a8,8,0,0,1-11.2-1.6A51.6,51.6,0,0,0,192,128a8,8,0,0,1-7.37-4.89,8,8,0,0,1,0-6.22A8,8,0,0,1,192,112a24,24,0,1,0-23.24-30,8,8,0,1,1-15.5-4A40,40,0,1,1,219,117.51a67.94,67.94,0,0,1,27.43,21.68A8,8,0,0,1,244.8,150.4ZM190.92,212a8,8,0,1,1-13.84,8,57,57,0,0,0-98.16,0,8,8,0,1,1-13.84-8,72.06,72.06,0,0,1,33.74-29.92,48,48,0,1,1,58.36,0A72.06,72.06,0,0,1,190.92,212ZM128,176a32,32,0,1,0-32-32A32,32,0,0,0,128,176ZM72,120a8,8,0,0,0-8-8A24,24,0,1,1,87.24,82a8,8,0,1,0,15.5-4A40,40,0,1,0,37,117.51,67.94,67.94,0,0,0,9.6,139.19a8,8,0,1,0,12.8,9.61A51.6,51.6,0,0,1,64,128,8,8,0,0,0,72,120Z',
    'user': 'M230.92,212c-15.23-26.33-38.7-45.21-66.09-54.16a72,72,0,1,0-73.66,0C63.78,166.78,40.31,185.66,25.08,212a8,8,0,1,0,13.85,8c18.84-32.56,52.14-52,89.07-52s70.23,19.44,89.07,52a8,8,0,1,0,13.85-8ZM72,96a56,56,0,1,1,56,56A56.06,56.06,0,0,1,72,96Z',
    'bookmark-simple': 'M184,32H72A16,16,0,0,0,56,48V224a8,8,0,0,0,12.24,6.78L128,193.43l59.77,37.35A8,8,0,0,0,200,224V48A16,16,0,0,0,184,32Zm0,177.57-51.77-32.35a8,8,0,0,0-8.48,0L72,209.57V48H184Z',
    'bookmark-simple-fill': 'M184,32H72A16,16,0,0,0,56,48V224a8,8,0,0,0,12.24,6.78L128,193.43l59.77,37.35A8,8,0,0,0,200,224V48A16,16,0,0,0,184,32Z',
    'corners-out': 'M216,48V88a8,8,0,0,1-16,0V56H168a8,8,0,0,1,0-16h40A8,8,0,0,1,216,48ZM88,200H56V168a8,8,0,0,0-16,0v40a8,8,0,0,0,8,8H88a8,8,0,0,0,0-16Zm120-40a8,8,0,0,0-8,8v32H168a8,8,0,0,0,0,16h40a8,8,0,0,0,8-8V168A8,8,0,0,0,208,160ZM88,40H48a8,8,0,0,0-8,8V88a8,8,0,0,0,16,0V56H88a8,8,0,0,0,0-16Z',
    'corners-in': 'M152,96V48a8,8,0,0,1,16,0V88h40a8,8,0,0,1,0,16H160A8,8,0,0,1,152,96ZM96,152H48a8,8,0,0,0,0,16H88v40a8,8,0,0,0,16,0V160A8,8,0,0,0,96,152Zm112,0H160a8,8,0,0,0-8,8v48a8,8,0,0,0,16,0V168h40a8,8,0,0,0,0-16ZM96,40a8,8,0,0,0-8,8V88H48a8,8,0,0,0,0,16H96a8,8,0,0,0,8-8V48A8,8,0,0,0,96,40Z',
    'play-fill': 'M240,128a15.74,15.74,0,0,1-7.6,13.51L88.32,229.65a16,16,0,0,1-16.2.3A15.86,15.86,0,0,1,64,216.13V39.87a15.86,15.86,0,0,1,8.12-13.82,16,16,0,0,1,16.2.3L232.4,114.49A15.74,15.74,0,0,1,240,128Z',
    'pause-fill': 'M216,48V208a16,16,0,0,1-16,16H160a16,16,0,0,1-16-16V48a16,16,0,0,1,16-16h40A16,16,0,0,1,216,48ZM96,32H56A16,16,0,0,0,40,48V208a16,16,0,0,0,16,16H96a16,16,0,0,0,16-16V48A16,16,0,0,0,96,32Z',
    'rewind-fill': 'M232,71.84V184.16a15.92,15.92,0,0,1-24.48,13.34L128,146.86v37.3a15.92,15.92,0,0,1-24.48,13.34L15.33,141.34a15.8,15.8,0,0,1,0-26.68L103.52,58.5A15.91,15.91,0,0,1,128,71.84v37.3L207.52,58.5A15.91,15.91,0,0,1,232,71.84Z',
    'fast-forward-fill': 'M256,128a15.76,15.76,0,0,1-7.33,13.34L160.48,197.5A15.91,15.91,0,0,1,136,184.16v-37.3L56.48,197.5A15.91,15.91,0,0,1,32,184.16V71.84A15.91,15.91,0,0,1,56.48,58.5L136,109.14V71.84A15.91,15.91,0,0,1,160.48,58.5l88.19,56.16A15.76,15.76,0,0,1,256,128Z',
    'navigation-arrow': 'M237.33,106.21,61.41,41l-.16-.05A16,16,0,0,0,40.9,61.25a1,1,0,0,0,.05.16l65.26,175.92A15.77,15.77,0,0,0,121.28,248h.3a15.77,15.77,0,0,0,15-11.29l.06-.2,21.84-78,78-21.84.2-.06a16,16,0,0,0,.62-30.38ZM149.84,144.3a8,8,0,0,0-5.54,5.54L121.3,232l-.06-.17L56,56l175.82,65.22.16.06Z',
    'path': 'M200,168a32.06,32.06,0,0,0-31,24H72a32,32,0,0,1,0-64h96a40,40,0,0,0,0-80H72a8,8,0,0,0,0,16h96a24,24,0,0,1,0,48H72a48,48,0,0,0,0,96h97a32,32,0,1,0,31-40Zm0,48a16,16,0,1,1,16-16A16,16,0,0,1,200,216Z',
    'cloud': 'M160,40A88.09,88.09,0,0,0,81.29,88.67,64,64,0,1,0,72,216h88a88,88,0,0,0,0-176Zm0,160H72a48,48,0,0,1,0-96c1.1,0,2.2,0,3.29.11A88,88,0,0,0,72,128a8,8,0,0,0,16,0,72,72,0,1,1,72,72Z',
    'person-simple-walk': 'M152,80a32,32,0,1,0-32-32A32,32,0,0,0,152,80Zm0-48a16,16,0,1,1-16,16A16,16,0,0,1,152,32Zm64,112a8,8,0,0,1-8,8c-35.31,0-52.95-17.81-67.12-32.12-2.74-2.77-5.36-5.4-8-7.84l-13.43,30.88,37.2,26.57A8,8,0,0,1,160,176v56a8,8,0,0,1-16,0V180.12l-31.07-22.2L79.34,235.19A8,8,0,0,1,72,240a7.84,7.84,0,0,1-3.19-.67,8,8,0,0,1-4.15-10.52l54.08-124.37c-9.31-1.65-20.92,1.2-34.7,8.58a163.88,163.88,0,0,0-30.57,21.77,8,8,0,0,1-10.95-11.66c2.5-2.35,61.69-57.23,98.72-25.08,3.83,3.32,7.48,7,11,10.57C166.19,122.7,179.36,136,208,136A8,8,0,0,1,216,144Z',
    'person-simple-run': 'M152,88a32,32,0,1,0-32-32A32,32,0,0,0,152,88Zm0-48a16,16,0,1,1-16,16A16,16,0,0,1,152,40Zm67.31,100.68c-.61.28-7.49,3.28-19.67,3.28-13.85,0-34.55-3.88-60.69-20a169.31,169.31,0,0,1-15.41,32.34,104.29,104.29,0,0,1,31.31,15.81C173.92,186.65,184,207.35,184,232a8,8,0,0,1-16,0c0-41.7-34.69-56.71-54.14-61.85-.55.7-1.12,1.41-1.69,2.1-19.64,23.8-44.25,36.18-71.63,36.18A92.29,92.29,0,0,1,31.2,208,8,8,0,0,1,32.8,192c25.92,2.58,48.47-7.49,67-30,12.49-15.14,21-33.61,25.25-47C86.13,92.35,61.27,111.63,61,111.84A8,8,0,1,1,51,99.36c1.5-1.2,37.22-29,89.51,6.57,45.47,30.91,71.93,20.31,72.18,20.19a8,8,0,1,1,6.63,14.56Z',
    'copy': 'M216,32H88a8,8,0,0,0-8,8V80H40a8,8,0,0,0-8,8V216a8,8,0,0,0,8,8H168a8,8,0,0,0,8-8V176h40a8,8,0,0,0,8-8V40A8,8,0,0,0,216,32ZM160,208H48V96H160Zm48-48H176V88a8,8,0,0,0-8-8H96V48H208Z',
  };
  document.body.insertAdjacentHTML('afterbegin', '<svg width="0" height="0" style="position:absolute" aria-hidden="true">'
    + Object.entries(ICONS).map(([n, d]) => `<symbol id="k-${n}" viewBox="0 0 256 256"><path d="${d}"/></symbol>`).join('') + '</svg>');

  const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const load = (k) => { try { return JSON.parse(sessionStorage.getItem(k)); } catch (e) { return null; } };
  const save = (k, v) => { try { if (v == null) sessionStorage.removeItem(k); else sessionStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  const go = (name) => { location.href = `FLOW-${name}.dc.html`; };
  const home = () => {
    let h = 'L1Home';
    try { h = sessionStorage.getItem('ap-home') || h; } catch (e) {}
    go(h);
  };

  // Toast: one at a time, at the top
  let toastEl = null, toastT = 0;
  function toast(text, opt) {
    const o = opt || {};
    if (toastEl) toastEl.remove();
    clearTimeout(toastT);
    const el = toastEl = document.createElement('div');
    el.className = 'k-toast';
    el.setAttribute('role', 'status');
    el.innerHTML = '<span></span>';
    el.firstChild.textContent = text;
    const hide = () => { clearTimeout(toastT); el.classList.remove('on'); setTimeout(() => el.remove(), 320); };
    if (o.action) {
      const b = document.createElement('button');
      b.type = 'button';
      b.textContent = o.action;
      b.onclick = () => { hide(); o.run(); };
      el.append(b);
    }
    document.body.append(el);
    el.getBoundingClientRect();
    el.classList.add('on');
    toastT = setTimeout(hide, o.ms || 4000);
  }
  // A toast for the next screen
  const later = (text) => save('ap-toast', text);
  addEventListener('load', () => { const t = load('ap-toast'); if (t) { save('ap-toast', null); toast(t); } });

  // «Поділитися»: the system menu where the browser has one, else the link is copied
  function share(title, screen) {
    const url = new URL('../#flow/' + screen, location.href).href;
    const copy = () => Promise.resolve(navigator.clipboard && navigator.clipboard.writeText(url)).catch(() => {}).then(() => toast('Посилання скопійовано'));
    if (navigator.share) navigator.share({ title, url }).catch((e) => { if (e.name !== 'AbortError') copy(); });
    else copy();
  }
  // A segmented control: names of the parts, the chosen one is in the state of the screen
  function seg(c, key, labels) {
    const cur = (c.state && c.state[key]) || 0;
    return {
      cur, lens: `width: calc((100% - 8px) / ${labels.length}); transform: translateX(${cur * 100}%)`,
      items: labels.map((label, i) => ({ label, on: i === cur, pick: () => c.setState({ [key]: i }) })),
    };
  }
  const param = (k) => new URLSearchParams(location.search).get(k);

  // ── Sample fields. c is the screen's component, its state holds { v, st: '' | typing | ok | bad }
  let owner = null;
  document.addEventListener('pointerdown', (e) => {
    if (owner && owner.state && owner.state.focus && !e.target.closest('.k-f,.k-code')) owner.setState({ focus: null });
  });
  function type(c, key, text, end) {
    const timers = c._typing || (c._typing = {});
    clearInterval(timers[key]);
    owner = c;
    if (calm()) { c.setState({ focus: key, [key]: { v: text, st: end } }); return; }
    let n = 0;
    c.setState({ focus: key, [key]: { v: '', st: 'typing' } });
    timers[key] = setInterval(() => {
      n++;
      if (n >= text.length) clearInterval(timers[key]);
      c.setState({ [key]: { v: text.slice(0, n), st: n >= text.length ? end : 'typing' } });
    }, 26);
  }
  const at = (c, key, start) => (c.state && c.state[key]) || (start ? { v: start, st: 'ok' } : { v: '', st: '' });
  // o: good, bad, err, ph (placeholder), start, secret, off
  function field(c, key, o) {
    const s = at(c, key, o.start), st = c.state || {};
    const shown = st['eye-' + key];
    return {
      v: s.v, ok: s.st === 'ok', bad: s.st === 'bad', err: s.st === 'bad' ? o.err : '',
      text: s.v ? (o.secret && !shown ? '•'.repeat(s.v.length) : s.v) : (o.ph || ' '),
      cls: 'k-f' + (s.v ? '' : ' empty') + (o.off ? ' off' : st.focus === key ? ' focus' : '') + (s.st === 'bad' ? ' bad' : '') + (o.secret ? ' eye' : ''),
      off: !!o.off,
      tap: () => {
        if (o.off || s.st === 'typing') return;
        const wrong = s.st === 'ok' && o.bad;
        if (s.st === 'ok' && !wrong) { owner = c; c.setState({ focus: key }); return; }
        type(c, key, wrong ? o.bad : o.good, wrong ? 'bad' : 'ok');
      },
      eyeIcon: shown ? '#k-eye-slash' : '#k-eye', eyeOn: !!shown, eyeLabel: shown ? 'Приховати пароль' : 'Показати пароль',
      eye: () => c.setState({ ['eye-' + key]: !shown }),
    };
  }
  // Six cells; the sixth digit starts the check by itself
  function code(c, key) {
    const s = at(c, key), focus = (c.state || {}).focus === key;
    return {
      ok: s.st === 'ok', err: s.st === 'bad' ? 'Неправильний код. Залишилось спроб: 4' : '',
      cells: [0, 1, 2, 3, 4, 5].map((i) => ({
        d: s.v[i] || '',
        cls: 'k-cell' + (s.st === 'ok' ? ' ok' : s.st === 'bad' ? ' bad' : focus && i === s.v.length || !s.v && i === 0 ? ' on' : ''),
      })),
      tap: () => { if (s.st !== 'typing') type(c, key, s.st === 'ok' ? '000000' : '123456', s.st === 'ok' ? 'bad' : 'ok'); },
    };
  }
  // Countdown to «Надіслати код повторно»
  function timer(c, key) {
    const k = key + 'Left';
    const left = c.state && c.state[k] != null ? c.state[k] : 59;
    return { wait: left > 0, done: left <= 0, text: '0:' + String(left).padStart(2, '0') };
  }
  function count(c, key) {
    const k = key + 'Left', t = c._left || (c._left = {});
    clearInterval(t[key]);
    c.setState({ [k]: 59 });
    t[key] = setInterval(() => {
      const n = c.state[k] - 1;
      if (n <= 0) clearInterval(t[key]);
      c.setState({ [k]: n });
    }, 1000);
  }
  // «Отримати код»: a short wait, then the cells
  function send(c, key, to) {
    c.setState({ [key + 'Step']: 'busy', focus: null });
    setTimeout(() => {
      c.setState({ [key + 'Step']: 'sent', [key + 'Code']: { v: '', st: '' }, focus: key + 'Code' });
      owner = c;
      count(c, key);
      toast('Код надіслано на ' + to);
    }, 700);
  }
  // A phone or an e-mail with its code. o: field options + mask, allow, keep (cells stay after success)
  function contact(c, key, o) {
    const step = (c.state || {})[key + 'Step'];
    const sent = step === 'sent', busy = step === 'busy';
    const cd = code(c, key + 'Code'), ok = sent && cd.ok;
    const f = field(c, key, Object.assign({}, o, { off: o.off || sent || busy }));
    return {
      f, code: cd, sent, ok, busy, idle: !busy, ask: !sent, cells: sent && !(ok && !o.keep), open: sent && !ok, done: ok,
      left: timer(c, key),
      askOff: !f.ok || o.allow === false || busy || !!o.off,
      send: () => send(c, key, o.mask),
      again: () => { count(c, key); toast('Код надіслано на ' + o.mask); },
      change: () => { clearInterval((c._left || {})[key]); c.setState({ [key + 'Step']: '', [key + 'Code']: { v: '', st: '' }, focus: key }); },
    };
  }
  const PHONE = { good: '+380 67 000 00 00', bad: '+380 67 000', err: 'Перевірте номер телефону', ph: '+380 __ ___ __ __', mask: '+380 67 *** ** 00' };
  const MAIL = { good: 'park.user@example.com', bad: 'park.user@', err: 'Перевірте адресу пошти', mask: 'p***@example.com' };
  const NICK = { good: 'park.user', bad: 'park', err: 'Нікнейм уже зайнятий' };
  // A new password, its four rules and the repeat
  function password(c, off) {
    const p = field(c, 'pass', { good: 'Zrazok2026', bad: 'zrazok', secret: true, off });
    const r = field(c, 'pass2', { good: 'Zrazok2026', bad: 'Zrazok202', err: 'Паролі не збігаються', secret: true, off });
    const rule = (text, met) => ({ text, cls: met ? 'ok' : p.bad ? 'no' : '', icon: met ? '#k-check-circle' : p.bad ? '#k-warning-circle' : '#k-circle' });
    const reqs = [
      rule('8–100 символів', p.v.length >= 8 && p.v.length <= 100), rule('велика літера', /[A-Z]/.test(p.v)),
      rule('мала літера', /[a-z]/.test(p.v)), rule('цифра', /\d/.test(p.v)),
    ];
    return { p, r, reqs, ok: p.ok && r.ok };
  }

  // ── A deactivated or deleted account: signing in asks first
  const two = (n) => String(n).padStart(2, '0');
  const date = (d) => `${two(d.getDate())}.${two(d.getMonth() + 1)}.${d.getFullYear()}`;
  const account = {
    off: () => save('ap-account', { st: 'off' }),
    remove() { const d = new Date(); d.setDate(d.getDate() + 14); save('ap-account', { st: 'del', date: date(d) }); },
  };
  function gate(c) {
    const a = load('ap-account');
    const open = (c.state || {}).gate && a;
    const back = (text) => { save('ap-account', null); later(text); home(); };
    const close = () => c.setState({ gate: false });
    return {
      enter: (then) => { if (a) c.setState({ gate: true }); else then(); },
      on: !!open, shut: !open, dim: open ? 'k-dim on' : 'k-dim',
      offCls: open && a.st === 'off' ? 'k-dlg on' : 'k-dlg', offShut: !(open && a.st === 'off'),
      delCls: open && a.st === 'del' ? 'k-dlg on' : 'k-dlg', delShut: !(open && a.st === 'del'),
      date: a && a.date,
      restore: () => back('Обліковий запис відновлено'),
      keep: () => back('Видалення скасовано'),
      close, out: () => { close(); go('L2Welcome'); },
    };
  }

  // Esc closes; the first button gets the focus when a dialog opens
  function dialogs(c, close) {
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && document.querySelector('.k-dlg.on,.k-sheet.on')) close(); });
  }
  function focusOpen() {
    const d = document.querySelector('.k-dlg.on,.k-sheet.on');
    if (d && !d.contains(document.activeElement)) setTimeout(() => { const b = d.querySelector('[data-first]') || d.querySelector('button'); if (b) b.focus({ preventScroll: true, focusVisible: false }); }, 30);
  }

  // A sheet is dragged 1:1 from wherever it is and closes when thrown down
  function sheet(el, close) {
    if (!el || el.__sheet) return;
    el.__sheet = true;
    let d = null, moved = false;
    el.addEventListener('pointerdown', (e) => {
      moved = false;
      if (e.button) return;
      const m = getComputedStyle(el).transform.match(/matrix\(([^)]+)\)/);
      d = { id: e.pointerId, y0: e.clientY, from: m ? +m[1].split(',')[5] : 0, on: false, h: [[e.clientY, e.timeStamp]] };
    });
    el.addEventListener('pointermove', (e) => {
      if (!d || e.pointerId !== d.id) return;
      if (!d.on) {
        if (Math.abs(e.clientY - d.y0) < 10) return;
        d.on = moved = true;
        d.y0 = e.clientY;
        el.setPointerCapture(e.pointerId);
        el.classList.add('drag');
      }
      d.h.push([e.clientY, e.timeStamp]);
      while (d.h.length > 2 && e.timeStamp - d.h[0][1] > 100) d.h.shift();
      const y = d.from + e.clientY - d.y0;
      d.y = y > 0 ? y : y * 100 / (100 - 2 * y);
      el.style.transform = `translate3d(0,${d.y.toFixed(1)}px,0)`;
    });
    const drop = (e) => {
      if (!d || e.pointerId !== d.id) return;
      const g = d;
      d = null;
      if (!g.on) return;
      const a = g.h[0], b = g.h[g.h.length - 1];
      const speed = e.timeStamp - b[1] < 80 && b[1] > a[1] ? (b[0] - a[0]) / (b[1] - a[1]) * 1000 : 0;
      el.classList.remove('drag');
      el.style.transform = '';
      if (e.type === 'pointerup' && g.y + speed * 0.499 > el.offsetHeight * 0.45) close();
    };
    el.addEventListener('pointerup', drop);
    el.addEventListener('pointercancel', drop);
    el.addEventListener('click', (e) => { if (moved && e.detail) { e.preventDefault(); e.stopPropagation(); } }, true);
  }

  return { share, seg, param, calm, load, save, go, home, toast, later, type, field, code, contact, password, account, gate, dialogs, focusOpen, sheet, PHONE, MAIL, NICK };
})();
