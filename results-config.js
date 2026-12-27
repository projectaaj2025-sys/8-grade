/* =====================================================================
   Настройка отправки результатов учителю в Google-таблицу.
   ---------------------------------------------------------------------
   endpointUrl: сюда учитель вставляет веб-адрес (/exec) своего
   развернутого Apps Script (см. SETUP_GOOGLE_SHEETS.md и Code.gs).
   Пока поле пустое, сайт работает без внешней таблицы: результаты
   сохраняются только в браузере этого устройства (localStorage)
   и видны в разделе «Учителю» на этом же устройстве.

   teacherToken: должен совпадать с TEACHER_TOKEN в google-apps-script/Code.gs.
   ===================================================================== */
window.RESULTS_CONFIG = {
  endpointUrl: "https://script.google.com/macros/s/AKfycbxxhHSrOdTxjnUyJFMx0yyVMWT3Vnh3MJN1_EuSYuHKIdgsBTnZVy_yvbR_CmIFMdll2Q/exec",
  teacherToken: "fo-8klass-2026"
};
