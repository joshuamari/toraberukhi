// Sentry.init({
//   dsn: "http://996e6a7f7f64d413dd43124ae5dece7e@o4507730788483072.ingest.us.sentry.io/4507767647436800",
// });
// try {
//   // Your code that might throw an error
//   throw new Error("Test error for user feedback");
// } catch (error) {
//   // Capture the exception and get the event ID
//   const eventId = Sentry.captureException(error);

//   // Show the user feedback dialog
//   Sentry.showReportDialog({
//     eventId: eventId, // Use the captured event ID here
//     title: "We're sorry about that!",
//     subtitle: "Please provide us with some feedback so we can fix the issue.",
//     subtitle2: "We appreciate your help!",
//     labelName: "Name",
//     labelEmail: "Email",
//     labelComments: "Anyare?",
//     labelSubmit: "Send Feedback",
//     successMessage: "Thank you for your feedback!",
//     // You can add your branding or message here if needed
//   });
// }
//#region GLOBALS
const rootFolder = `//${document.location.hostname}`;
let empDetails = [];
var dispatch_days = 0;
var to_add = 0;
const full = 183;
var dHistory = [];
var wHistory = [];
let monthNames2 = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];
let isSentryModalOpen = false;
let allowance = [];
let companies = [];
let previousDeptValue = 0;
//#endregion
checkAccess()
  .then((emp) => {
    if (emp.isSuccess) {
      empDetails = emp.data;
      $(document).ready(function () {
        fillEmployeeDetails();
        getYears();
        getGroups()
          .then((grps) => {
            fillGroups(grps);
            getCompany().then((comps) => {
              companies = comps;
              fillCompany(companies);
              Promise.all([
                getEmployees(),
                getLocations(),
                getInviteTypes(),
                getReqDepts(),
                getHeader(),
              ])
                .then(([emps, locs, invs, depts, header]) => {
                  fillEmployees(emps);
                  fillLocations(locs);
                  fillInvitations(invs);
                  fillReqDepts(depts);
                  renderHeader(header);
                  renderSalutation(header);
                })
                .catch((error) => {
                  alert(`${error}`);
                });
            });
          })
          .catch(() => {});

        if (window.PcsKhiTour) {
          window.PcsKhiTour.bindReplay("#tourReplayBtn", "dispatch");
          window.setTimeout(function () {
            window.PcsKhiTour.maybeStart("dispatch");
          }, 400);
        }
      });
    } else {
      alert(emp.message);
      window.location.href = `${rootFolder}/PCSKHI/Login`;
    }
  })
  .catch((error) => {
    alert(`${error}`);
  });
//#region BINDS

$(document).on("click", "#menu", function () {
  $(".navigation").addClass("open");
  $("body").addClass("overflow-hidden");
});
$(document).on("click", "#closeNav", function () {
  $(".navigation").removeClass("open");
  $("body").removeClass("overflow-hidden");
});
$(document).on("change", "#grpSel", function () {
  getEmployees().then((emps) => {
    fillEmployees(emps);
    displayAllowance();
  });
});
$(document).on("change", "#reqCompanySel", function () {
  getReqDepts().then((depts) => {
    fillReqDepts(depts);
  });
  $("#reqName").val("");
  $("#reqTel").val("");
  $("#reqFax").val("");
  if ($(this).val() == 3) {
    $("#reqName").val("Yoichi Miyake");
    $("#reqTel").val("+81-(0)70-1377-5051");
    $("#reqFax").val("+81-(0)70-1377-5051");
  }
});

$(document).on("change", "#reqDeptSel", function () {
  if (previousDeptValue == 15) {
    $("#copyInfoLabelOne").text("General Affairs & Personal Gr. Name:");
    $("#copyInfoNumberOne").text("General Affairs & Personal Gr. Number:");
    $("#copyInfoLabelTwo").text("Control Dept Corporate Planning Gr. Name:");
    $("#copyInfoNumberTwo").text("Control Dept Corporate Planning Gr. Number:");
    $("#comp_loc").text("大阪入国管理局　様");
    $("#deptCharge").val("企画本部　人事総務部　人事総務一課");
    $("#picName").val("貞方 由羽（サダカタ ユウ）");
    $("#deptChargeTel").val("078-682-5202");
  }
  if ($(this).val() == 15) {
    $("#copyInfoLabelOne").text(
      "Sakaide Personnel and Labor Sec., Ship&Offshore Name:"
    );
    $("#copyInfoNumberOne").text(
      "Sakaide Personnel and Labor Sec., Ship&Offshore Number:"
    );
    $("#copyInfoLabelTwo").text("General Affairs & Personal Gr Name:");
    $("#copyInfoNumberTwo").text("General Affairs & Personal Gr. Number:");
    $("#comp_loc").text("高松入国管理局　様");
    $("#deptCharge").val("人事労務総括部　工場労務部　坂出勤労課");
    $("#picName").val("重川 忍（シゲカワ シノブ）");
    $("#deptChargeTel").val("0877-46-1474");
  }
  if ($("#reqCompanySel").val() == 1) {
    if ($("#reqDeptSel").val() == 1) {
      $("#reqName").val("S. Tabata");
      $("#reqTel").val("+81-(0)78-682-5039");
      $("#reqFax").val("+81-(0)78-682-5041");
    } else if ($("#reqDeptSel").val() == 2) {
      $("#reqName").val("Takahiro Aoki");
      $("#reqTel").val("+81-(0)80-4153-7433");
      $("#reqFax").val("+81-(0)78-682-5539");
    } else if ($("#reqDeptSel").val() == 3) {
      $("#reqName").val("Hitoshi Sunouchi");
      $("#reqTel").val("+81-(0)78-682-5380");
      $("#reqFax").val("+81-(0)78-682-5535");
    } else if ($("#reqDeptSel").val() == 4) {
      $("#reqName").val("Kenichi Iikawa");
      $("#reqTel").val("+81-(0)");
      $("#reqFax").val("+81-(0)");
    } else if ($("#reqDeptSel").val() == 5) {
      $("#reqName").val("Takashi Tsujimoto");
      $("#reqTel").val("+81-(0)78-682-5561");
      $("#reqFax").val("+81-(0)78-682-5431");
    } else if ($("#reqDeptSel").val() == 6) {
      $("#reqName").val("Shigeyuki Oka");
      $("#reqTel").val("+81-(0)78-682-5252");
      $("#reqFax").val("+81-(0)78-682-5542");
    } else if ($("#reqDeptSel").val() == 7) {
      $("#reqName").val("Jun Toshihiro");
      $("#reqTel").val("+81-(0)78-682-5084");
      $("#reqFax").val("+81-(0)78-682-5433");
    } else if ($("#reqDeptSel").val() == 9) {
      $("#reqName").val("Jun Kohnoki");
      $("#reqTel").val("+81-(0)78-682-5266");
      $("#reqFax").val("+81-(0)78-682-5585");
    } else if ($("#reqDeptSel").val() == 10) {
      $("#reqName").val("Kazuhide Kayo");
      $("#reqTel").val("+81-(0)79-435-2231");
      $("#reqFax").val("+81-(0)79-435-2378");
    } else if ($("#reqDeptSel").val() == 11) {
      $("#reqName").val("Hirofumi Kuroda");
      $("#reqTel").val("+81-(0)78-682-5233");
      $("#reqFax").val("+81-(0)78-682-5244");
    } else if ($("#reqDeptSel").val() == 12) {
      $("#reqName").val("Saburo Ochiai");
      $("#reqTel").val("+81-(0)78-682-5072");
      $("#reqFax").val("+81-(0)78-682-5574");
    } else if ($("#reqDeptSel").val() == 14) {
      $("#reqName").val("Narimichi Oda");
      $("#reqTel").val("+81-(0)78-682-5363");
      $("#reqFax").val("+81-(0)78-682-5548");
    } else if ($("#reqDeptSel").val() == 15) {
      $("#reqName").val("Ryo Yasunaga");
      $("#reqTel").val("+81-(0)877-46-8780");
      $("#reqFax").val("+81-(0)877-46-1416");
    } else {
      $("#reqName").val("");
      $("#reqTel").val("");
      $("#reqFax").val("");
    }
  } else if ($("#reqCompanySel").val() == 2) {
    if ($("#reqDeptSel").val() == 13) {
      $("#reqName").val("H. Kurita");
      $("#reqTel").val("+81-(0)47-483-5811");
      $("#reqFax").val("+81-(0)47-483-3733");
    } else {
      $("#reqName").val("");
      $("#reqTel").val("");
      $("#reqFax").val("");
    }
  } else if ($("#reqCompanySel").val() == 3) {
    $("#reqName").val("Yoichi Miyake");
    $("#reqTel").val("+81-(0)70-1377-5051");
    $("#reqFax").val("+81-(0)70-1377-5051");
  } else {
    $("#reqName").val("");
    $("#reqTel").val("");
    $("#reqFax").val("");
  }
  previousDeptValue = $(this).val();
});

$(document).on("click", ".btn-close", function () {
  $(this).closest(".modal").find("input").attr("disabled", true);
  $("#btn-saveEntry").attr("e-id", 0);
});
$(document).on("click", ".btn-cancel", function () {
  $(this).closest(".modal").find(".btn-close").click();
});
$(document).on("click", ".btn-wh-close", function () {
  $(this).closest(".modal").find("input").attr("disabled", true);
  $("#btn-updateWorkEntry").attr("e-wh-id", 0);
  $("small").removeClass("block");
  $("small").addClass("hidden");
  clearAddWorkInputs();
  removeOutline();
});
$(document).on("click", ".btn-wh-cancel", function () {
  $(this).closest(".modal").find(".btn-wh-close").click();
});
$(document).on("change", ".ddates", function () {
  var startD = $("#startDate").val();
  var endD = $("#endDate").val();

  if (!startD || !endD) {
    return;
  }
  countDays(startD, endD)
    .then((cd) => {
      displayDays(cd);
      countTotal();
    })
    .catch((error) => {
      alert(`${error}`);
    });
});
$(document).on("change", "#empSel", function () {
  var emp = $("#empSel option:selected").text();
  $(".selectedEmp").text(emp);
  toggleLoadingAnimation(true);
  Promise.all([
    getPassport(),
    getVisa(),
    getDispatchHistory(),
    getDispatchDays(),
    getYearly(),
    getWorkHistory(),
    getAllowance(),
  ])
    .then(([pass, vsa, dlst, dd, yrl, wlst, baon]) => {
      fillPassport(pass);
      fillVisa(vsa);
      dispatch_days = dd;
      dHistory = dlst;
      fillDispatchHistory(dHistory);
      wHistory = wlst;
      fillWorkHistory(wHistory);
      countTotal();
      fillYearly(yrl);
      allowance = baon;
      displayAllowance();
      toggleLoadingAnimation(false);
    })
    .catch((error) => {
      alert(`${error}`);
      toggleLoadingAnimation(false);
    });
  if ($(this).val() === 0) {
    $("#empDetails__name").text("");
    $(".emptyState").removeClass("d-none");
    $(".withContent").addClass("d-none");
  } else {
    const empID = $("#empSel").find("option:selected").attr("emp-id");
    $("#empDetails__id").text(empID);
    $("#empDetails__name").text($("#empSel option:selected").text());
    $(".emptyState").addClass("d-none");
    $(".withContent").removeClass("d-none");
  }
});
$(document).on("change", "#locSel", function () {
  displayAllowance();
});
$(document).on("click", "#btnApply", function () {
  checkDispatch();
});
$(document).on("click", "#btnProceedExceedDays", function () {
  const warningModal = document.getElementById("exceedDaysWarning");
  if (warningModal) {
    $(warningModal).one("hidden.bs.modal", function () {
      fillAttachment();
    });
  }
  hideBootstrapModal("exceedDaysWarning");
});
$(document).on("click", ".btn-clear", function () {
  dispatch_days = 0;
  clearInput();
  clearGroup();
  clearCompany();

  $(".emptyState").removeClass("d-none");
  $(".withContent").addClass("d-none");
});

$(document).on("click", ".btn-delete", function () {
  var num = $(this).closest("tr").find("td:first-of-type").html();

  var trID = $(this).closest("tr").attr("d-id");
  $("#storeId").html(num);
  $("#storeId").attr("del-id", trID);
  $("#selectedEmp").text($("#empSel option:selected").text());
});
$(document).on("click", "#btn-deleteEntry", function () {
  deleteDispatch().then((res) => {
    if (res.isSuccess) {
      showToast("success", res.error);
      Promise.all([getDispatchHistory(), getDispatchDays(), getYearly()])
        .then(([dlst, dd, yrl]) => {
          dHistory = dlst;
          fillDispatchHistory(dHistory);
          dispatch_days = dd;
          fillYearly(yrl);
          countTotal();
          $("#deleteEntry .btn-close").click();
        })
        .catch((error) => {
          showToast("error", error);
        });
    } else {
      showToast("error", res.error);
    }
  });
});
$(document).on("click", ".btn-delete-work", function () {
  var num = $(this).closest("tr").find("td:first-of-type").html();

  var WHtrID = $(this).closest("tr").attr("wh-id");
  $("#storeWorkId").html(num);
  $("#storeWorkId").attr("del-work-id", WHtrID);
  $("#selectedEmpWH").text($("#empSel option:selected").text());
});
$(document).on("click", "#btn-deleteWorkHistory", function () {
  deleteWork().then((res) => {
    if (res.isSuccess) {
      showToast("success", res.error);
      getWorkHistory()
        .then((wlst) => {
          wHistory = wlst;
          fillWorkHistory(wHistory);
          $("#btn-deleteWorkHistory")
            .closest(".modal")
            .find(".btn-wh-close")
            .click();
        })
        .catch((error) => {
          showToast("error", error);
        });
    } else {
      showToast("error", res.error);
    }
  });
});
$(document).on("click", "#updateEmp", function () {
  const empID = $("#empSel").find("option:selected").attr("emp-id");
  if (!empID) {
    return;
  } else {
    window.location.href = `../empDetails?id=${empID}`;
  }
});

$(document).on("click", "#btn-saveEntry", function () {
  saveEditEntry().then((res) => {
    if (res.isSuccess) {
      showToast("success", res.error);
      Promise.all([getDispatchHistory(), getDispatchDays(), getYearly()])
        .then(([dlst, dd, yrl]) => {
          dHistory = dlst;
          fillDispatchHistory(dHistory);
          dispatch_days = dd;
          fillYearly(yrl);
          countTotal();
          $("#btn-saveEntry").closest(".modal").find(".btn-close").click();
        })
        .catch((error) => {
          showToast("error", error);
        });
    } else {
      showToast("error", res.error);
    }
  });
});
$(document).on("click", "#btn-updateWorkEntry", function () {
  saveEditWorkHistEntry()
    .then((res) => {
      if (res.isSuccess) {
        showToast("success", res.error);
        getWorkHistory()
          .then((wlst) => {
            wHistory = wlst;
            fillWorkHistory(wHistory);
            $("#btn-updateWorkEntry")
              .closest(".modal")
              .find(".btn-wh-close")
              .click();
          })
          .catch((error) => {
            showToast("error", error);
          });
      } else {
        showToast("error", res.error);
      }
    })
    .catch((error) => {
      showToast("error", error);
    });
});
$(document).on("change", ".edit-date", function () {
  computeTotalDays();
});
$(document).on("change", "#editentryDateP", function () {
  $("#editentryDateJ").attr("max", $(this).val());
});
$(document).on("change", "#editentryDateJ", function () {
  $("#editentryDateP").attr("min", $(this).val());
});
$(document).on("click", ".btn-edit", function () {
  var trID = parseInt($(this).closest("tr").attr("d-id"));
  getEditDetails(trID);
  $("#editentryDateP, #editentryDateJ").prop("disabled", false);
  showBootstrapModal("editEntry");
  $("#btn-saveEntry").attr("e-id", trID);
});
$(document).on("click", ".add-work", function () {
  $(
    "#addcompanyName, #addStartMonthYear, #addEndMonthYear, #addcompanyBusiness, #addbusinessContent, #addworkLocation"
  ).prop("disabled", false);
  const empID = $("#empSel").find("option:selected").attr("emp-id");
  showBootstrapModal("addNewWork");
});
$(document).on("click", "#btn-addWorkEntry", function () {
  addWorkHistory()
    .then((res) => {
      if (!res.isSuccess) {
        showToast("error", `${res.error}`);
      } else {
        getWorkHistory()
          .then((wlst) => {
            wHistory = wlst;
            fillWorkHistory(wHistory);
            clearAddWorkInputs();
            $("#btn-addWorkEntry")
              .closest(".modal")
              .find(".btn-wh-close")
              .click();
          })
          .catch((error) => {
            showToast("error", error);
          });
        showToast("success", "Successfully Added a Work History");
      }
    })
    .catch((error) => {
      showToast("error", error);
    });
});
$(document).on("click", ".btn-edit-work", function () {
  var WHtrID = parseInt($(this).closest("tr").attr("wh-id"));
  getEditWorkHistDetails(WHtrID);
  $(
    "#edit-companyName, #edit-StartMonthYear, #edit-EndMonthYear, #edit-companyBusiness, #edit-businessContent, #edit-workLocation"
  ).prop("disabled", false);
  showBootstrapModal("editWorkHistory");
  $("#btn-updateWorkEntry").attr("e-wh-id", WHtrID);
});
$(document).on("click", "#btnExport", function () {
  exportTable();
});
$(document).on("click", ".rmvToast", function () {
  $(this).closest(".toasty").remove();
});
$(document).on(
  "click",
  "#reqCompanySel, #reqDeptSel, #reqName, #reqTel, #reqFax, #empSel, #startDate, #endDate, #locSel, #specLocInput, #businessInput, #inviteSel, #workOrder, #projName, #gapName, #gapNum, #cdcpName, #cdcpNum, #deptCharge, #picName, #deptChargeTel",
  function () {
    $(this).removeClass("bg-red-100  border-red-400");
    $(".errTxt").remove();
  }
);
$(document).on("click", "#whConfirm", function () {
  $(".whConfirm-lbl").removeClass("text-red-600");
  $("#cbOutline").removeClass("outline outline-[2px] outline-[var(--red-200)]");
  $(".errTxt").remove();
});
$(document).on(
  "click",
  "#addcompanyName, #addStartMonthYear, #addEndMonthYear, #addcompanyBusiness, #addbusinessContent, #addworkLocation",
  function () {
    $(this).removeClass("bg-red-100  border-red-400");
    if ($(this).hasClass("company-name")) {
      $(".compNameError").removeClass("block");
      $(".compNameError").addClass("hidden");
    } else if ($(this).hasClass("company-business")) {
      $(".BusiError").removeClass("block");
      $(".BusiError").addClass("hidden");
    } else if ($(this).hasClass("business-content")) {
      $(".ContentError").removeClass("block");
      $(".ContentError").addClass("hidden");
    } else if ($(this).hasClass("work-location")) {
      $(".LocError").removeClass("block");
      $(".LocError").addClass("hidden");
    } else {
      $(".dateError").removeClass("block");
      $(".dateError").addClass("hidden");
    }
  }
);
$(document).on(
  "click",
  "#edit-companyName, #edit-StartMonthYear, #edit-EndMonthYear, #edit-companyBusiness, #edit-businessContent, #edit-workLocation",
  function () {
    $(this).removeClass("bg-red-100  border-red-400");
    if ($(this).hasClass("company-name")) {
      $(".compNameError").removeClass("block");
      $(".compNameError").addClass("hidden");
    } else if ($(this).hasClass("company-business")) {
      $(".BusiError").removeClass("block");
      $(".BusiError").addClass("hidden");
    } else if ($(this).hasClass("business-content")) {
      $(".ContentError").removeClass("block");
      $(".ContentError").addClass("hidden");
    } else if ($(this).hasClass("work-location")) {
      $(".LocError").removeClass("block");
      $(".LocError").addClass("hidden");
    } else {
      $(".dateError").removeClass("block");
      $(".dateError").addClass("hidden");
    }
  }
);
$(document).on("change", "#startDate", function () {
  const sdate = $(this).val();
  $("#endDate").attr("min", sdate);
});
$(document).on("click", "#logoutBtn", function () {
  logOut()
    .then((res) => {
      if (res.isSuccess) {
        window.location.href = `${rootFolder}/PCSKHI/Login`;
      }
    })
    .catch((error) => {
      alert(`${error}`);
    });
});
$(document).on("keypress", "#reqTel, #reqFax, #deptChargeTel", function (e) {
  if (
    (e.which != 35 && //not #
      e.which != 40 && //not (
      e.which != 41 && //not )
      e.which != 43 && //not +
      e.which != 45 && //not -
      e.which < 48) || //not a number
    e.which > 57
  ) {
    e.preventDefault();
  }
});
$(document).on("click", ".btn-bug", function () {
  openReport();
});
$(document).on("click", ".sentry-error-embed-wrapper", function () {
  isSentryModalOpen = false;
});
$(document).on("click", "#btnNext", function () {
  hideBootstrapModal("attachmentModal");
  fillAttachment2(wHistory);
});
$(document).on("click", "#btnBack", function () {
  hideBootstrapModal("attachmentModal2");
  showBootstrapModal("attachmentModal");
});
$(document).on("click", "#btnSend", function () {
  $("#btnSend").prop("disabled", true);
  // $('#btnSend').addClass("bg-[var(--secondary)] hover:bg-[var(--tertiary)] font-semibold rounded-md px-3 py-1  text-[var(--dark)]")
  insertDispatch()
    .then((res) => {
      const isSuccess = res.isSuccess;
      if (!isSuccess) {
        showToast("error", `${res.message}`);
        $("#buttonHere").html(` <button type="button" data-bs-dismiss="modal"
          aria-label="Close" class="btn bg-[var(--dark)] hover:bg-[var(--dark-200)] text-[var(--white)]" id="btnBack">
            Back
          </button>
            <button class="btn-send btn" id="btnSend">Submit Request</button>
           `);
      } else {
        $("#buttonHere").html(`
          <button type="button" data-bs-dismiss="modal"
   aria-label="Close" class="btn bg-[var(--dark)] hover:bg-[var(--dark-200)] text-[var(--white)]" id="btnBack">
     Back
   </button>
         <button class="btn-send btn" id="btnSend">Submit Request</button>
        `);
        Promise.all([getDispatchHistory(), getDispatchDays(), getYearly()])
          .then(([dlst, dd, yrl]) => {
            dHistory = dlst;
            fillDispatchHistory(dHistory);
            dispatch_days = dd;
            fillYearly(yrl);
            clearInput();
            clearCompany();
            showToast(
              "success",
              "Successfully sent a dispatch request to KDT."
            );
          })
          .catch((error) => {
            alert(`${error}`);
          });
      }
      hideBootstrapModal("attachmentModal2");
      $("#btnSend").prop("disabled", false);
      toggleLoadingAnimation(false);
    })
    .catch((error) => {
      hideBootstrapModal("attachmentModal");
      $("#btnSend").prop("disabled", false);
      toggleLoadingAnimation(false);
      alert(`${error}`);
    });
});
$(document).on("click", ".lbl-viewForm", function () {
  $("#left").toggleClass("changeSize");
  $(".errTxt").remove();
  $(".sticky-buttons").toggleClass("appear");
  $(".viewForm").toggleClass("bgChange");
  if ($("#left").hasClass("changeSize")) {
    $(this).html(
      `Hide Dispatch Form <i class='bx bx-chevrons-up text-[20px] animate-bounce text-[var(--gray-text)] align-middle ps-2' ></i>`
    );
    $("#left").after(`
      <div class="absolute w-full h-full bg-black opacity-[0.2] z-10 " id="overlay" ></div>
      `);
  } else {
    $(this).html(
      `View Dispatch Form <i class='bx bx-chevrons-down text-[20px] animate-bounce  text-[var(--gray-text)] align-middle ps-2'></i>`
    );
    $("#overlay").remove();
    $(".viewForm").animate(
      {
        scrollTop: 0,
      },
      ""
    );
  }
});

$(document).on("click", "#whConfirm", function () {
  const workConfirm = $("#whConfirm").is(":checked");
});

$(document).on("click", ".toggle.small", function () {
  $(this).removeClass("outline outline-offset-2 outline-red-500  ");
});

// $(document).on("input", "#businessInput", function (e) {
//   const value = e.target.value;
//   const pattern = /^[\u3040-\u30FF\u4E00-\u9FFF\uFF66-\uFF9F]*$/;

//   if (!pattern.test(value)) {
//     $(this).addClass("bg-red-100  border-red-400");
//     e.target.value = value.replace(/[^ぁ-んァ-ン一-龥ｦ-ﾟ]/g, "");
//     e.target.setCustomValidity("Invalid input");
//   } else {
//     $(this).removeClass("bg-red-100  border-red-400");
//     e.target.setCustomValidity("");
//   }
// });

//#endregion

//#region FUNCTIONS
function getBootstrapModal(elementId) {
  const element = document.getElementById(elementId);

  if (!element || !window.bootstrap) {
    return { element: null, instance: null };
  }

  return {
    element,
    instance: bootstrap.Modal.getOrCreateInstance(element),
  };
}

function showBootstrapModal(elementId) {
  const { instance } = getBootstrapModal(elementId);
  if (instance) {
    instance.show();
  }
}

function hideBootstrapModal(elementId) {
  const { instance } = getBootstrapModal(elementId);
  if (instance) {
    instance.hide();
  }
}

function openReport() {
  if (!isSentryModalOpen) {
    const eventId = Sentry.captureException(new Error("Error report"));

    Sentry.showReportDialog({
      eventId: eventId,
      title: "We're sorry about that!",
      subtitle: "Please provide us with some feedback so we can fix the issue.",
      subtitle2: "We appreciate your help!",
      labelName: "Name",
      labelEmail: "Email",
      labelComments: "What process did you do?",
      labelSubmit: "Send Feedback",
      successMessage: "Thank you for your feedback!",
    });
  }
  isSentryModalOpen = true;
}
function getAllowance() {
  const empID = $("#empSel").find("option:selected").attr("emp-id");
  return new Promise((resolve, reject) => {
    $.ajax({
      type: "GET",
      url: "php/get_allowance.php",
      data: {
        empID: empID,
      },
      dataType: "json",
      success: function (response) {
        const allowance = response;
        resolve(allowance);
      },
      error: function (xhr, status, error) {
        if (xhr.status === 404) {
          reject("Not Found Error: The requested resource was not found.");
        } else if (xhr.status === 500) {
          reject("Internal Server Error: There was a server error.");
        } else {
          reject(
            `An unspecified error occurred while fetching allowance: ${error}`
          );
        }
      },
    });
  });
}
function displayAllowance() {
  const empVal = parseInt($("#empSel").val());
  let locVal = parseInt($("#locSel").val());
  let currency = "¥";
  let amount = 0;

  if (locVal === 2) {
    locVal = 1;
  } else if (locVal === 3) {
    currency = "$";
  }

  if (empVal !== 0 && locVal !== 0) {
    const result = allowance.find((item) => item.location_id == locVal);
    amount = result ? result.amount : 0;
  }
  $("#allowanceDisplay").text(`${currency}${amount}`);
}
function formatName(name) {
  const [last, given] = name.split(",");
  const surname = last.toUpperCase();
  return given + " " + surname;
}
function fillAttachment() {
  // const reqDept = $("#reqDeptInput").val(); //Input Type Req Dept
  const reqDept = $("#reqDeptSel").find("option:selected").attr("reqdept-name"); //Select Type Req Dept
  // const reqName = $("#reqNameInput").val();
  const fName = empDetails.firstname;
  const sName = empDetails.surname;
  const fullName = capitalizeWords(`${fName} ${sName}`);
  const grp = $("#grpSel").find("option:selected").text();
  const emp = $("#empSel").find("option:selected").text();
  const startD = $("#startDate").val();
  const endD = $("#endDate").val();
  const locID = $("#locSel").find("option:selected").attr("loc-id");
  const specLoc = $("#specLocInput").val();
  const inviteID = $("#inviteSel").find("option:selected").attr("inv-id");
  const workOrder = $("#workOrder").val();
  const projName = $("#projName").val();
  const allowance_jp = allowance[0]["amount"];
  const allowance_us = allowance[1]["amount"];
  const siteDispatch = $("#siteDispatch").is(":checked");

  const reqCompany = $("#reqCompanySel").find("option:selected").text();
  const reqName = $("#reqName").val();
  const reqTel = $("#reqTel").val();
  const reqFax = $("#reqFax").val();
  const gapName = $("#gapName").val();
  const gapNum = $("#gapNum").val();
  const cdcpName = $("#cdcpName").val();
  const cdcpNum = $("#cdcpNum").val();
  const departmentSelected = $("#reqDeptSel").val();
  if (departmentSelected == 15) {
    const newAddress = ": 1, Kawasaki cho, Sakaide city, Kagawa 762-8507 Japan";
    $("#printCopyInfoLabelOne")[0].firstChild.nodeValue =
      "Sakaide Personnel and Labor Sec., Ship&Offshore:";
    $("#printCopyInfoLabelTwo")[0].firstChild.nodeValue =
      "General Affairs & Personal Gr.:";
    $("#disAddress").html(
      '<span id="location" class="font-semibold text-[10px]">SAKAIDE</span>' +
        newAddress
    );
    $("#disPhone").text("Phone: 81-(0)877-46-0315");
    $("#disFax").text("Facsimile: 81-(0)877-46-4397");
  } else {
    const newAddress =
      ": 1-1, Higashikawasaki 3-Chome, Chuo-ku, KOBE 650-8670 Japan";
    $("#printCopyInfoLabelOne")[0].firstChild.nodeValue =
      "General Affairs & Personal Gr.:";
    $("#printCopyInfoLabelTwo")[0].firstChild.nodeValue =
      "Control Dept Corporate Planning Gr.:";
    $("#disAddress").html(
      '<span id="location" class="font-semibold text-[10px]">KOBE</span>' +
        newAddress
    );
    $("#disPhone").text("Phone: 81-(0)78-682-5202");
    $("#disFax").text("Facsimile:81-(0)78-682-5574");
  }
  $("#printJap, #printPh, #printThird").empty();

  // Requester Info
  $("#printCompany").text(reqCompany);
  $("#printBU").text(reqDept);
  $("#printKHI").text(reqName); //requester name
  $("#printTel").text(reqTel);
  $("#printFax").text(reqFax);

  //Dispatch Info
  $("#printName").text(formatName(emp));
  $("#printFrom").text(formatDate(startD));
  $("#printTo").text(formatDate(endD));
  if (locID == 1) {
    insertIconCountry(1);
    $("#printJap").text(specLoc);
  }
  if (locID == 2) {
    insertIconCountry(2);
    $("#printPh").text(specLoc);
  }
  if (locID == 3) {
    insertIconCountry(3);
    $("#printThird").text(specLoc);
  }
  if (inviteID == 1) {
    insertIconInvitation(1);
  }
  if (inviteID == 2) {
    insertIconInvitation(2);
  }
  if (inviteID == 3) {
    insertIconInvitation(3);
  }
  if (siteDispatch === true) {
    $(".siteDispatch").html(`<i class="bx bx-x down"></i>`);
  }
  if (siteDispatch === false) {
    $(".siteDispatch").empty();
  }
  $("#printSalaryJP").text(allowance_jp);
  $("#printSalaryUS").text(allowance_us);
  $("#printWO").text(workOrder);
  $("#printProject").text(projName);

  //Copy Info
  $("#printGAPName").text(gapName);
  $("#printGAPNumber").text(gapNum);
  $("#printCDCPName").text(cdcpName);
  $("#printCDCPNumber").text(cdcpNum);

  var today = new Date();
  var day = today.getDate();
  var month = today.getMonth() + 1;
  var year = today.getFullYear();

  if (day < 10) {
    day = "0" + day;
  }
  if (month < 10) {
    month = "0" + month;
  }
  var month;
  var str = year + "-" + month + "-" + day;
  $("#printDate").text(formatDate(str));
  showBootstrapModal("attachmentModal");
}
function formatDate(date) {
  var [year, month, day] = date.split("-");
  monthName = monthNames2[parseInt(month) - 1];

  return day + " " + monthName + " " + year;
}

function fillAttachment2(wList) {
  const business = $("#businessInput").val();
  const emp = $("#empSel").find("option:selected").text();
  const selected_company = $("#reqCompanySel")
    .find("option:selected")
    .attr("comp-id");
  const departmentSelected = $("#reqDeptSel").val();
  const company_jap =
    companies.find((item) => item.id == selected_company)?.company_jap || null;
  const company_desc =
    companies.find(
      (item) => item.id == selected_company && departmentSelected != 15
    )?.company_desc || "坂出工場";
  const company_loc =
    companies.find(
      (item) => item.id == selected_company && departmentSelected != 15
    )?.company_loc || "高松入国管理局　様";
  const deptCharge = $("#deptCharge").val();
  const picName = $("#picName").val();
  const deptChargeTel = $("#deptChargeTel").val();
  let today = new Date();
  let day = today.getDate();
  let month = today.getMonth() + 1;
  let year = today.getFullYear();

  if (day < 10) {
    day = "0" + day;
  }
  if (month < 10) {
    month = "0" + month;
  }

  let str = "";
  $("#workHistoryTable tbody").empty();
  if (wList.length != 0) {
    $.each(wList, function (index, item) {
      if (item.end_year == null) {
        item.end_year = "";
      }
      if (item.end_month == null) {
        item.end_month = "";
      }
      if (item.end_year == "-0001") {
        item.end_year = "";
      }
      if (item.end_month == "11") {
        item.end_month = "";
      }
      str += `
      <tr>
        <td>${item.start_year}</td>
        <td>${item.start_month}</td>
        <td>${item.end_year}</td>
        <td>${item.end_month}</td>
        <td>${item.comp_name}</td>
        <td>${item.comp_business}</td>
        <td>${item.business_cont}</td>
        <td>${item.work_loc}</td>
      </tr>
    `;
    });
  } else {
    str = `
    <tr>
      <td colspan="9" class="text-center">
        No data found.
      </td>
    </tr>
    `;
  }
  $("#workHistoryTable tbody").append(str);

  $("#whYear").text(year);
  $("#whMonth").text(month);
  $("#whDay").text(day);
  $("#whName").text(emp);
  $("#whBusiness").text(business);

  //About
  $("#comp_jap").text(company_jap);
  $("#comp_desc").text(company_desc);
  $("#comp_loc").text(company_loc);
  $("#printWorkCompany").text(`${company_jap} ${company_desc}`);
  $("#printDeptCharge").text(deptCharge);
  $("#printPICName").text(picName);
  $("#printPICNumber").text(deptChargeTel);

  showBootstrapModal("attachmentModal2");
}

function insertIconCountry(id) {
  $(".countries").empty();

  const iconElement = $("<i>").addClass("bx bx-x down");

  const countriesContainers = $(".countries");
  if (id === 1) {
    countriesContainers.eq(0).append(iconElement);
  }
  if (id === 2) {
    countriesContainers.eq(1).append(iconElement);
  }
  if (id === 3) {
    countriesContainers.eq(2).append(iconElement);
  }
}
function insertIconInvitation(id) {
  $(".inv").empty();

  const iconElement = $("<i>").addClass("bx bx-x down");

  const countriesContainers = $(".inv");
  if (id === 1) {
    countriesContainers.eq(0).append(iconElement);
  }
  if (id === 2) {
    countriesContainers.eq(1).append(iconElement);
  }
  if (id === 3) {
    countriesContainers.eq(2).append(iconElement);
  }
}

function getCompany() {
  return new Promise((resolve, reject) => {
    $.ajax({
      type: "GET",
      url: "php/get_req_comp.php",
      dataType: "json",
      success: function (response) {
        const comps = response.result;
        resolve(comps);
      },
      error: function (xhr, status, error) {
        if (xhr.status === 404) {
          reject("Not Found Error: The requested resource was not found.");
        } else if (xhr.status === 500) {
          reject("Internal Server Error: There was a server error.");
        } else {
          reject("An unspecified error occurred while fetching companies.");
        }
      },
    });
  });
}
function fillCompany(comps) {
  const compIDs = comps.map((obj) => obj.id);
  var compSelect = $("#reqCompanySel");
  compSelect.html(
    `<option value=${compIDs.toString()} hidden>Select Company</option>`
  );
  // compSelect.html(`<option value='0' hidden>Select Company</option>`);
  $.each(comps, function (index, item) {
    var option = $("<option>")
      .attr("value", item.id)
      .text(item.company_name)
      .attr("comp-id", item.id);
    compSelect.append(option);
  });
}
function getGroups() {
  return new Promise((resolve, reject) => {
    $.ajax({
      type: "GET",
      url: "php/get_groups.php",
      dataType: "json",
      success: function (response) {
        const grps = response;
        resolve(grps);
      },
      error: function (xhr, status, error) {
        if (xhr.status === 404) {
          reject("Not Found Error: The requested resource was not found.");
        } else if (xhr.status === 500) {
          reject("Internal Server Error: There was a server error.");
        } else {
          reject("An unspecified error occurred while fetching groups.");
        }
      },
    });
  });
}
function getHeader() {
  return new Promise((resolve, reject) => {
    $.ajax({
      type: "GET",
      url: "requestList/api/get_header.php",
      dataType: "json",
      success: function (response) {
        if (!response || !response.success) {
          reject(
            (response && response.message) || "Failed to load header data."
          );
          return;
        }
        resolve(response.data);
      },
      error: function (xhr, status, error) {
        if (xhr.status === 404) {
          reject("Not Found Error: The requested resource was not found.");
        } else if (xhr.status === 500) {
          reject("Internal Server Error: There was a server error.");
        } else {
          reject("An unspecified error occurred while loading header data.");
        }
      },
    });
  });
}
function renderHeader(data) {
  const pres = data?.president;
  const co = data?.care_of;

  if (!pres?.name) {
    $("#requestHeader").empty();
    return;
  }

  $("#requestHeader").html(`
    <p class="font-semibold font-['Arial']">
      ${pres.prefix} ${pres.name} (President)
    </p>
    ${
      co?.name
        ? `<p class="font-semibold font-['Arial']">(c/o ${co.prefix} ${co.name})</p>`
        : ""
    }
  `);
}
function renderSalutation(data) {
  const pres = data?.president;
  let salutation = "Dear Sir,";

  if (pres?.prefix === "Ms.") {
    salutation = "Dear Madam,";
  }

  $("#requestSalutation").text(salutation);
}
function fillGroups(grps) {
  const groupIDS = grps.map((obj) => obj.id);
  var grpSelect = $("#grpSel");
  grpSelect.html(`<option value=${groupIDS.toString()}>Select Group</option>`);
  // grpSelect.html(`<option value='0' hidden>Select Group</option>`);
  $.each(grps, function (index, item) {
    var option = $("<option>")
      .attr("value", item.id)
      .text(item.name)
      .attr("grp-id", item.id);
    grpSelect.append(option);
  });
}
function getEmployees() {
  const grpID = $("#grpSel").val();
  dispatch_days = 0;
  return new Promise((resolve, reject) => {
    $.ajax({
      type: "POST",
      url: "php/get_employees.php",
      data: {
        grpID: grpID,
      },
      dataType: "json",
      success: function (response) {
        const emps = response;
        resolve(emps);
      },
      error: function (xhr, status, error) {
        if (xhr.status === 404) {
          reject("Not Found Error: The requested resource was not found.");
        } else if (xhr.status === 500) {
          reject("Internal Server Error: There was a server error.");
        } else {
          reject("An unspecified error occurred fetching employee list.");
        }
      },
    });
  });
}
function fillEmployees(emps) {
  var empSelect = $("#empSel");
  empSelect.html("<option value='0' hidden>Select Employee</option>");
  $.each(emps, function (index, item) {
    var option = $("<option>")
      // .attr("value", item.id)
      .text(capitalizeWords(item.name))
      .attr("emp-id", item.id);
    empSelect.append(option);
  });
}
function countDays(strt, end) {
  return new Promise((resolve, reject) => {
    $.ajax({
      type: "POST",
      url: "php/check_add_duration.php",
      data: {
        dateFrom: strt,
        dateTo: end,
      },
      dataType: "json",
      success: function (response) {
        const countDays = response;
        resolve(countDays);
      },
      error: function (xhr, status, error) {
        if (xhr.status === 404) {
          reject("Not Found Error: The requested resource was not found.");
        } else if (xhr.status === 500) {
          reject("Internal Server Error: There was a server error.");
        } else {
          reject("An unspecified error occurred while checking add duration.");
        }
      },
    });
  });
}
function displayDays(cdays) {
  if (cdays.difference === 1) {
    $("#daysCount").text(" 1 day");
  } else {
    $("#daysCount").text(`${cdays.difference} days`);
  }
  to_add = cdays.toAdd;
}
function getPassport() {
  const empID = $("#empSel").find("option:selected").attr("emp-id");
  const sDate = $("#startDate").val();
  const eDate = $("#endDate").val();

  return new Promise((resolve, reject) => {
    if (empID === undefined) {
      resolve([]);
    }
    $.ajax({
      type: "POST",
      url: "php/get_passport.php",
      data: {
        empID: empID,
        sDate: sDate,
        eDate: eDate,
      },
      dataType: "json",
      success: function (response) {
        const pport = response;
        resolve(pport);
      },
      error: function (xhr, status, error) {
        if (xhr.status === 404) {
          reject("Not Found Error: The requested resource was not found.");
        } else if (xhr.status === 500) {
          reject("Internal Server Error: There was a server error.");
        } else {
          reject(
            "An unspecified error occurred while fetching passport details."
          );
        }
      },
    });
  });
}
function fillPassport(pport) {
  if (Object.keys(pport).length > 0) {
    const pnum = pport.number;
    const pbday = pport.bday;
    const pissue = pport.issue;
    const pexpiry = pport.expiry;
    const pvalid = pport.valid;
    $("#passNo").text(pnum);
    $("#passBday").text(pbday);
    $("#passIssue").text(pissue);
    $("#passExp").text(pexpiry);
    if (pvalid) {
      $("#passStatus").removeClass("bg-danger");
      $("#passStatus").addClass("bg-[var(--tertiary)]");
      $("#passStatus").text("Valid");
    } else {
      $("#passStatus").removeClass("bg-[var(--tertiary)]");
      $("#passStatus").addClass("bg-danger");
      $("#passStatus").text("Expired");
    }
    $("#passDeets").removeClass("d-none");
    $("#passEmpty").addClass("d-none");
  } else {
    $("#passDeets").addClass("d-none");
    $("#passEmpty").removeClass("d-none");
  }
}
function getVisa() {
  const empID = $("#empSel").find("option:selected").attr("emp-id");
  const sDate = $("#startDate").val();
  const eDate = $("#endDate").val();
  return new Promise((resolve, reject) => {
    if (empID === undefined) {
      resolve([]);
    }
    $.ajax({
      type: "POST",
      url: "php/get_visa.php",
      data: {
        empID: empID,
        sDate: sDate,
        eDate: eDate,
      },
      dataType: "json",
      success: function (response) {
        const visa = response;
        resolve(visa);
      },
      error: function (xhr, status, error) {
        if (xhr.status === 404) {
          reject("Not Found Error: The requested resource was not found.");
        } else if (xhr.status === 500) {
          reject("Internal Server Error: There was a server error.");
        } else {
          reject("An unspecified error occurred while fetching visa details.");
        }
      },
    });
  });
}
function fillVisa(vsa) {
  if (Object.keys(vsa).length > 0) {
    const vnum = vsa.number;
    const vissue = vsa.issue;
    const vexpiry = vsa.expiry;
    const vvalid = vsa.valid;
    $("#visaNo").text(vnum);
    $("#visaIssue").text(vissue);
    $("#visaExp").text(vexpiry);
    if (vvalid) {
      $("#visaStatus").removeClass("bg-danger");
      $("#visaStatus").addClass("bg-[var(--tertiary)]");
      $("#visaStatus").text("Valid");
    } else {
      $("#visaStatus").removeClass("bg-[var(--tertiary)]");
      $("#visaStatus").addClass("bg-danger");
      $("#visaStatus").text("Expired");
    }
    $("#visaDeets").removeClass("d-none");
    $("#visaEmpty").addClass("d-none");
  } else {
    $("#visaDeets").addClass("d-none");
    $("#visaEmpty").removeClass("d-none");
  }
}
function getWorkHistory() {
  const empID = $("#empSel").find("option:selected").attr("emp-id");
  // const yScope = $("#dToggle").val();
  return new Promise((resolve, reject) => {
    if (empID === undefined) {
      resolve([]);
    }
    $.ajax({
      type: "POST",
      url: "php/get_work_history.php",
      data: {
        empID: empID,
        // yScope: yScope,
      },
      dataType: "json",
      success: function (response) {
        const wList = response.result;
        resolve(wList);
      },
      error: function (xhr, status, error) {
        if (xhr.status === 404) {
          reject("Not Found Error: The requested resource was not found.");
        } else if (xhr.status === 500) {
          reject("Internal Server Error: There was a server error.");
        } else {
          reject("An unspecified error occurred while fetching work history.");
        }
      },
    });
  });
}
function fillWorkHistory(wList) {
  var tableBody = $("#wList");
  let count = 0;
  tableBody.empty();
  if (wList.length === 0) {
    var addDataRow = $(
      "<tr> <td colspan='10' class='add-work text-center text-[var(--gray-text)] bg-[var(--white)]'> + Add New Item</td></tr>"
    );
    tableBody.append(addDataRow);
  } else {
    $.each(wList, function (index, item) {
      if (item.end_year == 0) {
        item.end_year = null;
      }
      if (item.end_month == 0) {
        item.end_month = null;
      }
      var row = $(`<tr wh-id=${item.id}>`);
      row.append(`<td data-exclude='true'>${index + 1}</td>`);
      row.append(
        `<td  data-f-name="Arial" data-f-sz="9"  data-a-h="center" data-a-v="middle" 	data-b-a-s="thin" data-b-a-c="000000">${item.start_year}</td>`
      );
      row.append(
        `<td  data-f-name="Arial" data-f-sz="9"  data-a-h="center" data-a-v="middle" 	data-b-a-s="thin" data-b-a-c="000000">${item.start_month}</td>`
      );
      row.append(
        `<td  data-f-name="Arial" data-f-sz="9"  data-a-h="center" data-a-v="middle" 	data-b-a-s="thin" data-b-a-c="000000">${
          item.end_year ? item.end_year : ""
        }</td>`
      );
      row.append(
        `<td  data-f-name="Arial" data-f-sz="9"  data-a-h="center" data-a-v="middle" 	data-b-a-s="thin" data-b-a-c="000000">${
          item.end_month ? item.end_month : ""
        }</td>`
      );
      row.append(
        `<td  data-f-name="Arial" data-f-sz="9"  data-a-h="center" data-a-v="middle" 	data-b-a-s="thin" data-b-a-c="000000">${item.comp_name}</td>`
      );
      row.append(
        `<td  data-f-name="Arial" data-f-sz="9"  data-a-h="center" data-a-v="middle" 	data-b-a-s="thin" data-b-a-c="000000">${item.comp_business}</td>`
      );
      row.append(
        `<td  data-f-name="Arial" data-f-sz="9"  data-a-h="center" data-a-v="middle" 	data-b-a-s="thin" data-b-a-c="000000">${item.business_cont}</td>`
      );
      row.append(
        `<td  data-f-name="Arial" data-f-sz="9"  data-a-h="center" data-a-v="middle" 	data-b-a-s="thin" data-b-a-c="000000">${item.work_loc}</td>`
      );

      row.append(`<td data-exclude='true'>
        <div class="d-flex gap-2 justify-end">
        <button
          class="btn-edit-work"
          title="Edit Work Entry"
          
        >
        <i class='bx bxs-edit fs-5' ></i>
        </button>
        <button
          class="btn-delete-work"
          title="Delete Work Entry"
          data-bs-toggle="modal"
          data-bs-target="#deleteWorkHistory"
        >
          <i class="bx bx-trash fs-5"></i>
        </button>
      </div></td>`);

      tableBody.append(row);
      count++;
    });
    if (count < 3) {
      var addDataRow = $(
        "<tr> <td colspan='10' class='add-work text-center text-[var(--gray-text)] bg-[var(--white)]'> + Add New Item</td></tr>"
      );
      tableBody.append(addDataRow);
    }
  }
}
function getDispatchHistory() {
  const empID = $("#empSel").find("option:selected").attr("emp-id");
  return new Promise((resolve, reject) => {
    if (empID === undefined) {
      resolve([]);
    }
    $.ajax({
      type: "POST",
      url: "php/get_dispatch_history.php",
      data: {
        empID: empID,
      },
      dataType: "json",
      success: function (response) {
        const dList = response;
        resolve(dList);
      },
      error: function (xhr, status, error) {
        if (xhr.status === 404) {
          reject("Not Found Error: The requested resource was not found.");
        } else if (xhr.status === 500) {
          reject("Internal Server Error: There was a server error.");
        } else {
          reject(
            "An unspecified error occurred while fetching dispatch history."
          );
        }
      },
    });
  });
}
function fillDispatchHistory(dlist) {
  var tableBody = $("#dList");
  tableBody.empty();
  if (dlist.length === 0) {
    var noDataRow = $(
      "<tr><td colspan='7' class='text-center'>No data found</td></tr>"
    );
    tableBody.append(noDataRow);
  } else {
    $.each(dlist, function (index, item) {
      var row = $(`<tr d-id=${item.id}>`);
      row.append(`<td data-exclude='true'>${index + 1}</td>`);
      row.append(
        `<td  data-f-name="Arial" data-f-sz="9"  data-a-h="center" data-a-v="middle" 	data-b-a-s="thin" data-b-a-c="000000">${item.locationName}</td>`
      );
      row.append(
        `<td  data-f-name="Arial" data-f-sz="9"  data-a-h="center" data-a-v="middle" 	data-b-a-s="thin" data-b-a-c="000000">${item.fromDate}</td>`
      );
      row.append(
        `<td  data-f-name="Arial" data-f-sz="9"  data-a-h="center" data-a-v="middle" 	data-b-a-s="thin" data-b-a-c="000000">${item.toDate}</td>`
      );
      if (item.duration > 183) {
        row.append(
          `<td class="redText" data-f-name="Arial" data-f-sz="9"  data-a-h="center" data-a-v="middle" 	data-b-a-s="thin" data-b-a-c="000000" data-f-color="FFFF0000">${item.duration}</td>`
        );
      } else {
        row.append(
          `<td  data-f-name="Arial" data-f-sz="9"  data-a-h="center" data-a-v="middle" 	data-b-a-s="thin" data-b-a-c="000000">${item.duration}</td>`
        );
      }

      if (item.pastOne > 183) {
        row.append(
          `<td class="redText" data-f-name="Arial" data-f-sz="9"  data-a-h="center" data-a-v="middle" 	data-b-a-s="thin" data-b-a-c="000000" data-f-color="FFFF0000">${item.pastOne}</td>`
        );
      } else {
        row.append(
          `<td  data-f-name="Arial" data-f-sz="9"  data-a-h="center" data-a-v="middle" 	data-b-a-s="thin" data-b-a-c="000000" >${item.pastOne}</td>`
        );
      }

      // row.append(`<td data-exclude='true'>
      //   <div class="d-flex gap-2 justify-end">
      //   <button
      //     class="btn-edit"
      //     title="Edit Entry"

      //   >
      //   <i class='bx bxs-edit fs-5' ></i>
      //   </button>
      //   <button
      //     class="btn-delete"
      //     title="Delete Entry"
      //     data-bs-toggle="modal"
      //     data-bs-target="#deleteEntry"
      //   >
      //     <i class="bx bx-trash fs-5"></i>
      //   </button>
      // </div></td>`);
      row.append(`<td data-exclude='true'></td>`);

      tableBody.append(row);
    });
  }
}
function getDispatchDays() {
  const empID = $("#empSel").find("option:selected").attr("emp-id");
  return new Promise((resolve, reject) => {
    if (empID === undefined) {
      resolve(0);
    }
    $.ajax({
      type: "POST",
      url: "php/check_duration.php",
      data: {
        empID: empID,
      },
      dataType: "json",
      success: function (response) {
        const dDays = response;
        resolve(dDays);
      },
      error: function (xhr, status, error) {
        if (xhr.status === 404) {
          reject("Not Found Error: The requested resource was not found.");
        } else if (xhr.status === 500) {
          reject("Internal Server Error: There was a server error.");
        } else {
          reject("An unspecified error occurred checking duration.");
        }
      },
    });
  });
}
function getEstimatedDispatchDays() {
  return parseInt(to_add, 10) + parseInt(dispatch_days, 10);
}
function willExceedDispatchLimit() {
  return getEstimatedDispatchDays() > full;
}
function showExceedDaysWarning() {
  const empName = $("#empSel option:selected").text() || "This employee";
  const totalDays = getEstimatedDispatchDays();
  $("#exceedDaysEmpName").text(empName);
  $("#exceedDaysTotal").text(`${totalDays} days`);
  showBootstrapModal("exceedDaysWarning");
}
function countTotal() {
  const daysCount = parseInt(to_add, 10);
  const dispDays = parseInt(dispatch_days, 10);
  var countText = "";
  const dd = daysCount + dispDays;
  if (dd == 1) {
    countText = `1 day`;
  } else {
    if (dd > 183) {
      $("#rangeCount").addClass("redText");
      countText = `${dd} days`;
    } else {
      $("#rangeCount").removeClass("redText");
      countText = `${dd} days`;
    }
  }

  $("#rangeCount").text(countText);

  setBar(dd);
  colorBar(dd);
}
function setBar(dd) {
  const wd = (dd / full) * 100;
  $("#progBar").css("width", `${wd}%`);
}
function colorBar(dd) {
  $("#daysWarning span").text(
    "Warning: Total dispatch days exceeds 183 days for this year."
  );
  $("#daysWarning").addClass("d-none");
  if (dd >= full) {
    $("#progBar")
      .addClass("bg-danger")
      .removeClass("bg-[var(--tertiary)] bg-warning");

    if (dd > full) {
      $("#daysWarning").removeClass("d-none");
    }
  } else if (dd >= 150 && dd < full) {
    $("#progBar")
      .addClass("bg-warning")
      .removeClass("bg-[var(--tertiary)] bg-danger");
  } else {
    $("#progBar")
      .addClass("bg-[var(--tertiary)]")
      .removeClass("bg-warning bg-danger");
  }
}
function removeOutline() {
  $(
    "#edit-companyName, #edit-StartMonthYear, #edit-EndMonthYear, #edit-companyBusiness, #edit-businessContent, #edit-workLocation, #addcompanyName, #addStartMonthYear, #addEndMonthYear, #addcompanyBusiness, #addbusinessContent, #addworkLocation"
  ).removeClass("bg-red-100  border-red-400");
}
function checkDispatch() {
  // const reqDept = $("#reqDeptInput").val(); //Input Type Req Dept
  const reqDept = $("#reqDeptSel").find("option:selected").attr("reqdept-name"); //Select Type Req Dept
  // const reqName = $("#reqNameInput").val();
  const empID = $("#empSel").find("option:selected").attr("emp-id");
  const startD = $("#startDate").val();
  const endD = $("#endDate").val();
  const locID = $("#locSel").find("option:selected").attr("loc-id");
  const specLoc = $("#specLocInput").val();
  const inviteID = $("#inviteSel").find("option:selected").attr("inv-id");
  const workOrder = $("#workOrder").val();
  const projName = $("#projName").val();
  const business = $("#businessInput").val();
  const siteDispatch = $("#siteDispatch").is(":checked");
  const workConfirm = $("#whConfirm").is(":checked");
  const reqCompany = $("#reqCompanySel")
    .find("option:selected")
    .attr("comp-id");
  const reqName = $("#reqName").val();
  const reqTel = $("#reqTel").val();
  const reqFax = $("#reqFax").val();
  const gapName = $("#gapName").val();
  const gapNum = $("#gapNum").val();
  const cdcpName = $("#cdcpName").val();
  const cdcpNum = $("#cdcpNum").val();
  const deptCharge = $("#deptCharge").val();
  const picName = $("#picName").val();
  const deptChargeTel = $("#deptChargeTel").val();
  let ctr = 0;
  let firstIncompleteInput = null;
  const viewForm = $(".viewForm");

  toggleLoadingAnimation(true);

  if (!cdcpNum) {
    $("#cdcpNum").addClass("bg-red-100  border-red-400");
    if (!firstIncompleteInput) firstIncompleteInput = $("#cdcpNum");
    ctr++;
  }
  if (!cdcpName) {
    $("#cdcpName").addClass("bg-red-100  border-red-400");
    if (!firstIncompleteInput) firstIncompleteInput = $("#cdcpName");
    ctr++;
  }
  if (!gapNum) {
    $("#gapNum").addClass("bg-red-100  border-red-400");
    if (!firstIncompleteInput) firstIncompleteInput = $("#gapNum");
    ctr++;
  }
  if (!gapName) {
    $("#gapName").addClass("bg-red-100  border-red-400");
    if (!firstIncompleteInput) firstIncompleteInput = $("#gapName");
    ctr++;
  }

  if (!deptChargeTel) {
    $("#deptChargeTel").addClass("bg-red-100  border-red-400");
    if (!firstIncompleteInput) firstIncompleteInput = $("#deptChargeTel");
    ctr++;
  }
  if (!picName) {
    $("#picName").addClass("bg-red-100  border-red-400");
    if (!firstIncompleteInput) firstIncompleteInput = $("#picName");
    ctr++;
  }
  if (!deptCharge) {
    $("#deptCharge").addClass("bg-red-100  border-red-400");
    if (!firstIncompleteInput) firstIncompleteInput = $("#deptCharge");
    ctr++;
  }
  if (!business) {
    $("#businessInput").addClass("bg-red-100  border-red-400");
    if (!firstIncompleteInput) firstIncompleteInput = $("#businessInput");
    ctr++;
  }

  if (!locID) {
    $("#locSel").addClass("bg-red-100  border-red-400");
    if (!firstIncompleteInput) firstIncompleteInput = $("#locSel");
    ctr++;
  }
  if (!specLoc) {
    $("#specLocInput").addClass("bg-red-100  border-red-400");
    if (!firstIncompleteInput) firstIncompleteInput = $("#specLocInput");
    ctr++;
  }
  if (!inviteID) {
    $("#inviteSel").addClass("bg-red-100  border-red-400");
    if (!firstIncompleteInput) firstIncompleteInput = $("#inviteSel");
    ctr++;
  }
  if (!workOrder) {
    $("#workOrder").addClass("bg-red-100  border-red-400");
    if (!firstIncompleteInput) firstIncompleteInput = $("#workOrder");
    ctr++;
  }
  if (!projName) {
    $("#projName").addClass("bg-red-100  border-red-400");
    if (!firstIncompleteInput) firstIncompleteInput = $("#projName");
    ctr++;
  }

  if (!reqCompany) {
    $("#reqCompanySel").addClass("bg-red-100  border-red-400");
    if (!firstIncompleteInput) firstIncompleteInput = $("#reqCompanySel");
    ctr++;
  }
  if (!reqDept) {
    $("#reqDeptSel").addClass("bg-red-100  border-red-400");
    if (!firstIncompleteInput) firstIncompleteInput = $("#reqDeptSel");
    ctr++;
  }
  if (!reqName) {
    $("#reqName").addClass("bg-red-100  border-red-400");
    if (!firstIncompleteInput) firstIncompleteInput = $("#reqName");
    ctr++;
  }
  if (!reqTel) {
    $("#reqTel").addClass("bg-red-100  border-red-400");
    if (!firstIncompleteInput) firstIncompleteInput = $("#reqTel");
    ctr++;
  }
  if (!reqFax) {
    $("#reqFax").addClass("bg-red-100  border-red-400");
    if (!firstIncompleteInput) firstIncompleteInput = $("#reqFax");
    ctr++;
  }
  if (!empID) {
    $("#empSel").addClass("bg-red-100  border-red-400");
    if (!firstIncompleteInput) firstIncompleteInput = $("#empSel");
    ctr++;
  }
  if (!startD) {
    $("#startDate").addClass("bg-red-100  border-red-400");
    if (!firstIncompleteInput) firstIncompleteInput = $("#startDate");
    ctr++;
  }
  if (!endD) {
    $("#endDate").addClass("bg-red-100  border-red-400");
    if (!firstIncompleteInput) firstIncompleteInput = $("#endDate");
    ctr++;
  }

  if (ctr > 0) {
    $(".error-msg").html(`
    <div class="errTxt  flex items-center gap-1">
    <i class='bx bx-info-circle text-red-600'></i>
    <p class="text-red-600">Please complete all fields.</p>
    </div>`);
    if (firstIncompleteInput) {
      const offsetTop =
        firstIncompleteInput.offset().top -
        viewForm.offset().top +
        viewForm.scrollTop();
      viewForm.animate({ scrollTop: offsetTop }, 500);
    }

    toggleLoadingAnimation(false);
    return;
  }
  if (!workConfirm) {
    $(".whConfirm-lbl").addClass("text-red-600");
    $("#cbOutline").addClass("outline outline-[2px] outline-[var(--red-200)]");
    // $(".error-msg").html(`
    // <div class="errTxt  flex items-center gap-1">
    // <i class='bx bx-info-circle text-red-600'></i>
    // <p class="text-red-600">Please confirm Work History first.</p>
    // </div>`);
    showToast(
      "error",
      "Please confirm that you have checked the work history table."
    );
    $(".toggle.small").addClass("outline outline-offset-2 outline-red-500  ");

    toggleLoadingAnimation(false);
    return;
  }
  const startDate = new Date(startD);
  const endDate = new Date(endD);
  if (endDate < startDate) {
    alert("End date must not be earlier than start date.");
    $("#endDate").val("");
    to_add = 0;
    countTotal();
    $("#daysCount").text("");
    toggleLoadingAnimation(false);
    return;
  }
  toggleLoadingAnimation(false);
  if (willExceedDispatchLimit()) {
    showExceedDaysWarning();
    return;
  }
  fillAttachment();
}
function insertDispatch() {
  // const reqDept = $("#reqDeptInput").val(); //Input Type Req Dept
  const reqDept = $("#reqDeptSel").val(); //Select Type Req Dept
  // const reqName = $("#reqNameInput").val();
  const empID = $("#empSel").find("option:selected").attr("emp-id");
  const startD = $("#startDate").val();
  const endD = $("#endDate").val();
  const locID = $("#locSel").find("option:selected").attr("loc-id");
  const specLoc = $("#specLocInput").val();
  const business = $("#businessInput").val();
  const inviteID = $("#inviteSel").find("option:selected").attr("inv-id");
  const workOrder = $("#workOrder").val();
  const projName = $("#projName").val();
  const siteDispatch = $("#siteDispatch").is(":checked");
  const workConfirm = $("#whConfirm").is(":checked");

  const reqCompany = $("#reqCompanySel")
    .find("option:selected")
    .attr("comp-id");
  const reqName = $("#reqName").val();
  const reqTel = $("#reqTel").val();
  const reqFax = $("#reqFax").val();
  const gapName = $("#gapName").val();
  const gapNum = $("#gapNum").val();
  const cdcpName = $("#cdcpName").val();
  const cdcpNum = $("#cdcpNum").val();
  const deptCharge = $("#deptCharge").val();
  const picName = $("#picName").val();
  const deptChargeTel = $("#deptChargeTel").val();

  toggleLoadingAnimation(true);
  $("#buttonHere").html(`
    <button class="btn-send disabled:bg-[var(--secondary-100)] inline-flex items-center" disabled>
           <svg class="animate-spin  mr-3 h-5 w-5 " xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
             <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
             <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
     </svg>
     Sending Request . . .
    </button>
   `);
  if (!workConfirm) {
    $("#whConfirm-lbl").addClass("text-red-600");
    $("#cbOutline").addClass("outline outline-[2px] outline-[var(--red-200)]");
    $(".error-msg").html(`
    <div class="errTxt  flex items-center gap-1">
    <i class='bx bx-info-circle text-red-600'></i>
    <p class="text-red-600">Please confirm Work History first.</p>
    </div>`);
    toggleLoadingAnimation(false);
    return;
  }
  return new Promise((resolve, reject) => {
    $.ajax({
      type: "POST",
      url: "php/insert_request.php",
      data: {
        // request_name: reqName,
        empID: empID,
        locID: locID,
        spec_loc: specLoc,
        dateFrom: startD,
        dateTo: endD,
        inviID: inviteID,
        workOrder: workOrder,
        project_name: projName,
        request_dept: reqDept,
        site_dispatch: siteDispatch,
        business: business,
        req_company: reqCompany,
        req_name: reqName,
        req_tel: reqTel,
        req_fax: reqFax,
        gap_name: gapName,
        gap_tel: gapNum,
        cdcp_name: cdcpName,
        cdcp_tel: cdcpNum,
        dept_in_charge: deptCharge,
        dic_name: picName,
        dic_tel: deptChargeTel,
      },
      dataType: "json",
      success: function (response) {
        const res = response;
        resolve(res);
      },
      error: function (xhr, status, error) {
        if (xhr.status === 404) {
          reject("Not Found Error: The requested resource was not found.");
        } else if (xhr.status === 500) {
          reject("Internal Server Error: There was a server error.");
        } else {
          reject(error);
        }
      },
    });
  });
}
function clearInput() {
  $(
    "#reqDeptSel, #grpSel, #empSel, #startDate, #endDate, #locSel, #specLocInput, #inviteSel, #workOrder, #projName, #businessInput"
  ).removeClass("bg-red-100  border-red-400");
  $(".errTxt").remove();
  $("#locSel, #inviteSel, #reqDeptSel, #reqCompanySel").val(0);

  $(
    "#startDate, #endDate, #specLocInput, #workOrder, #projName, #businessInput"
  ).val("");

  $("#siteDispatch").prop("checked", false);
  $("#whConfirm").prop("checked", false);

  $(".whConfirm-lbl").removeClass("text-red-600");
  $("#cbOutline").removeClass("outline outline-[2px] outline-[var(--red-200)]");
  to_add = 0;
  $("#daysCount").text("0 Day");
  $("#allowanceDisplay").text("0");
}
function clearGroup() {
  $("#grpSel").val($("#grpSel option:first").val());
  $("#grpSel").change();
}
function clearCompany() {
  $("#reqCompanySel").val($("#reqCompanySel option:first").val());
  $("#reqCompanySel").change();
}
function clearAddWorkInputs() {
  $(
    "#addcompanyName, #addStartMonthYear, #addEndMonthYear, #addcompanyBusiness, #addbusinessContent, #addworkLocation"
  ).removeClass("bg-red-100  border-red-400");
  $(
    "#addcompanyName, #addStartMonthYear, #addEndMonthYear, #addcompanyBusiness, #addbusinessContent, #addworkLocation"
  ).val("");
}

function getLocations() {
  return new Promise((resolve, reject) => {
    $.ajax({
      type: "GET",
      url: "php/get_location.php",
      dataType: "json",
      success: function (response) {
        const locs = response;
        resolve(locs);
      },
      error: function (xhr, status, error) {
        if (xhr.status === 404) {
          reject("Not Found Error: The requested resource was not found.");
        } else if (xhr.status === 500) {
          reject("Internal Server Error: There was a server error.");
        } else {
          reject("An unspecified error occurred fetching locations.");
        }
      },
    });
  });
}
function fillLocations(locs) {
  var locSelect = $("#locSel");
  locSelect.html("<option value='0' hidden>Select Place of Service</option>");
  $("#editentryLocation").empty();
  $.each(locs, function (index, item) {
    var option = $("<option>")
      .attr("value", item.id)
      .text(item.name)
      .attr("loc-id", item.id);
    locSelect.append(option);
    $("#editentryLocation").append(option.clone());
  });
}
function getInviteTypes() {
  return new Promise((resolve, reject) => {
    $.ajax({
      type: "GET",
      url: "php/get_invitation.php",
      dataType: "json",
      success: function (response) {
        const invis = response;
        resolve(invis);
      },
      error: function (xhr, status, error) {
        if (xhr.status === 404) {
          reject("Not Found Error: The requested resource was not found.");
        } else if (xhr.status === 500) {
          reject("Internal Server Error: There was a server error.");
        } else {
          reject("An unspecified error occurred fetching invitation types.");
        }
      },
    });
  });
}
function fillInvitations(invis) {
  var invSelect = $("#inviteSel");
  invSelect.html("<option value='0' hidden>Select Invitation</option>");
  $("#editentryInvite").empty();
  $.each(invis, function (index, item) {
    var option = $("<option>")
      .attr("value", item.id)
      .text(item.type)
      .attr("inv-id", item.id);
    invSelect.append(option);
    $("#editentryInvite").append(option.clone());
  });
}
function getReqDepts() {
  return new Promise((resolve, reject) => {
    const compID = $("#reqCompanySel").val();
    if (compID.length > 1) {
      //disables the req's dept selection if there's no company selected
      $("#reqDeptSel").prop("disabled", true);
      resolve([]);
    } else {
      $("#reqDeptSel").prop("disabled", false);
    }
    $.ajax({
      type: "POST",
      url: "php/get_req_dep.php",
      data: {
        compID: compID,
      },
      dataType: "json",
      success: function (response) {
        if (response.isSuccess) {
          const reqdepts = response.result;
          resolve(reqdepts);
        }
      },
      error: function (xhr, status, error) {
        if (xhr.status === 404) {
          reject("Not Found Error: The requested resource was not found.");
        } else if (xhr.status === 500) {
          reject("Internal Server Error: There was a server error.");
        } else {
          reject(
            "An unspecified error occurred fetching requester's department."
          );
        }
      },
    });
  });
}
function fillReqDepts(depts) {
  var reqDeptSel = $("#reqDeptSel");
  reqDeptSel.html(
    "<option value='0' hidden>Select Requester's Department</option>"
  );
  $("#editentryReqDept").empty();

  $.each(depts, function (index, item) {
    var option = $("<option>")
      .attr("value", item.id)
      .text(item.dep_name)
      .attr("reqdept-name", item.dep_name);
    reqDeptSel.append(option);
    $("#editentryReqDept").append(option.clone());
  });
}
function deleteDispatch() {
  const delID = $("#storeId").attr("del-id");
  return new Promise((resolve, reject) => {
    $.ajax({
      type: "POST",
      url: "php/delete_dispatch_history.php",
      dataType: "json",
      data: {
        dispatchID: delID,
      },
      success: function (response) {
        const res = response;
        resolve(res);
      },
      error: function (xhr, status, error) {
        if (xhr.status === 404) {
          reject("Not Found Error: The requested resource was not found.");
        } else if (xhr.status === 500) {
          reject("Internal Server Error: There was a server error.");
        } else {
          reject(
            "An unspecified error occurred while deleting dispatch history."
          );
        }
      },
    });
  });
}
function deleteWork() {
  const delWorkID = $("#storeWorkId").attr("del-work-id");
  return new Promise((resolve, reject) => {
    $.ajax({
      type: "POST",
      url: "php/delete_work_history.php",
      dataType: "json",
      data: {
        work_histID: delWorkID,
      },
      success: function (response) {
        const res = response;
        resolve(res);
      },
      error: function (xhr, status, error) {
        if (xhr.status === 404) {
          reject("Not Found Error: The requested resource was not found.");
        } else if (xhr.status === 500) {
          reject("Internal Server Error: There was a server error.");
        } else {
          reject(
            "An unspecified error occurred while deleting dispatch history."
          );
        }
      },
    });
  });
}
function addWorkHistory() {
  const empID = $("#empSel").find("option:selected").attr("emp-id");
  const comp_name = $("#addcompanyName").val();
  const startMonthYear = $("#addStartMonthYear").val();
  const endMonthYear = $("#addEndMonthYear").val();
  const comp_business = $("#addcompanyBusiness").val();
  const business_cont = $("#addbusinessContent").val();
  const work_loc = $("#addworkLocation").val();
  let errcount = 0;

  if (!comp_name) {
    $("#addcompanyName").addClass("bg-red-100  border-red-400");
    $(".compNameError").removeClass("hidden");
    $(".compNameError").addClass("block flex items-center gap-1 text-red-600");
    errcount++;
  }
  if (!startMonthYear) {
    $("#addStartMonthYear").addClass("bg-red-100  border-red-400");
    $(".dateError").removeClass("hidden");
    $(".dateError").addClass("block flex items-center gap-1 text-red-600");
    errcount++;
  }
  if (!comp_business) {
    $("#addcompanyBusiness").addClass("bg-red-100  border-red-400");
    $(".BusiError").removeClass("hidden");
    $(".BusiError").addClass("block flex items-center gap-1 text-red-600");
    errcount++;
  }
  if (!business_cont) {
    $("#addbusinessContent").addClass("bg-red-100  border-red-400");
    $(".ContentError").removeClass("hidden");
    $(".ContentError").addClass("block flex items-center gap-1 text-red-600");
    errcount++;
  }
  if (!work_loc) {
    $("#addworkLocation").addClass("bg-red-100  border-red-400");
    $(".LocError").removeClass("hidden");
    $(".LocError").addClass("block flex items-center gap-1 text-red-600");
    errcount++;
  }
  $(".dateError").text("Please Complete the Fields");
  return new Promise((resolve, reject) => {
    if (endMonthYear && endMonthYear < startMonthYear) {
      $("#addEndMonthYear").val("");
      $("#addStartMonthYear").val("");
      $("#addEndMonthYear").addClass("bg-red-100  border-red-400");
      $("#addStartMonthYear").addClass("bg-red-100  border-red-400");
      $(".dateError").removeClass("hidden");
      $(".dateError").addClass("block flex items-center gap-1 text-red-600");
      $(".dateError").text(
        "Invalid Date. End date must not be earlier than Start date."
      );
      reject("Invalid Date. End date must not be earlier than Start date.");
      return;
    }
    if (errcount > 0) {
      reject("Complete all fields.");
      return;
    }
    $.ajax({
      type: "POST",
      url: "php/insert_work_history.php",
      data: {
        empID: empID,
        comp_name: comp_name,
        date_monthYearStart: startMonthYear,
        date_monthYearEnd: endMonthYear,
        comp_business: comp_business,
        business_cont: business_cont,
        work_loc: work_loc,
      },
      dataType: "json",
      success: function (response) {
        const res = response;
        resolve(res);
      },
      error: function (xhr, status, error) {
        if (xhr.status === 404) {
          reject("Not Found Error: The requested resource was not found.");
        } else if (xhr.status === 500) {
          reject("Internal Server Error: There was a server error.");
        } else {
          reject("An unspecified error occurred while inserting work history.");
        }
      },
    });
  });
}

function checkAccess() {
  // const response = {
  //   isSuccess: true,
  //   data: {
  //     id: 6969,
  //     group: "Systems Group",
  //     empname: {
  //       firstname: "Korin Kitto",
  //       surname: "Medurano",
  //     },
  //   },
  // };
  // const response = {
  //   isSuccess: false,
  //   message: "Access Denied",
  // };
  // const response = {
  //   isSuccess: false,
  //   message: "Not logged in",
  // };
  return new Promise((resolve, reject) => {
    $.ajax({
      type: "GET",
      url: "global/check_login.php",
      dataType: "json",
      success: function (data) {
        const acc = data;
        resolve(acc);
      },
      error: function (xhr, status, error) {
        if (xhr.status === 404) {
          reject("Not Found Error: The requested resource was not found.");
        } else if (xhr.status === 500) {
          reject("Internal Server Error: There was a server error.");
        } else {
          reject("An unspecified error occurred while checking login details.");
        }
      },
    });
    // resolve(response);
  });
}
function fillEmployeeDetails() {
  const fName = empDetails.firstname;
  const sName = empDetails.surname;
  const initials = getInitials(fName, sName);
  const grpName = empDetails.group;
  const fullName = capitalizeWords(`${fName} ${sName}`);
  $("#empLabel").html(`${fullName}`);
  $("#empInitials").html(`${initials}`);
  $("#grpLabel").html(`${grpName}`);
  if (typeof setAppVersion === "function") {
    setAppVersion(empDetails && empDetails.app_version);
  }
}
function capitalizeWords(str) {
  return str
    .toLowerCase()
    .split(" ")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}
function getInitials(firstname, surname) {
  let initials = "";
  var firstInitial = firstname.charAt(0);
  var lastInitial = surname.charAt(0);
  initials = `${firstInitial}${lastInitial}`;
  return initials.toUpperCase();
}

function saveEditEntry() {
  var loc = $("#editentryLocation").val();
  var dateJapan = $("#editentryDateJ").val();
  var datePh = $("#editentryDateP").val();
  const empID = $("#empSel").find("option:selected").attr("emp-id");
  const editID = $("#btn-saveEntry").attr("e-id");
  return new Promise((resolve, reject) => {
    $.ajax({
      type: "POST",
      url: "php/update_dispatch_history.php",
      data: {
        dispatchID: editID,
        locID: loc,
        dateFrom: dateJapan,
        dateTo: datePh,
        empID: empID,
      },
      dataType: "json",
      success: function (response) {
        const res = response;
        resolve(res);
      },
      error: function (xhr, status, error) {
        if (xhr.status === 404) {
          reject("Not Found Error: The requested resource was not found.");
        } else if (xhr.status === 500) {
          reject("Internal Server Error: There was a server error.");
        } else {
          reject("An unspecified error occurred while updating dispatch data.");
        }
      },
    });
  });
}
function saveEditWorkHistEntry() {
  var startMonthYear = $("#edit-StartMonthYear").val();
  var endMonthYear = $("#edit-EndMonthYear").val();
  var compName = $("#edit-companyName").val();
  var compBusiness = $("#edit-companyBusiness").val();
  var businesscont = $("#edit-businessContent").val();
  var workloc = $("#edit-workLocation").val();
  // const empID = $("#empSel").find("option:selected").attr("emp-id");
  const editID = $("#btn-updateWorkEntry").attr("e-wh-id");
  let errcount = 0;

  if (!compName) {
    $("#edit-companyName").addClass("bg-red-100  border-red-400");
    $(".compNameError").removeClass("hidden");
    $(".compNameError").addClass("block flex items-center gap-1 text-red-600");
    errcount++;
  }
  if (!startMonthYear) {
    $("#edit-StartMonthYear").addClass("bg-red-100  border-red-400");
    $(".dateError").removeClass("hidden");
    $(".dateError").addClass("block flex items-center gap-1 text-red-600");
    errcount++;
  }
  if (!compBusiness) {
    $("#edit-companyBusiness").addClass("bg-red-100  border-red-400");
    $(".BusiError").removeClass("hidden");
    $(".BusiError").addClass("block flex items-center gap-1 text-red-600");
    errcount++;
  }
  if (!businesscont) {
    $("#edit-businessContent").addClass("bg-red-100  border-red-400");
    $(".ContentError").removeClass("hidden");
    $(".ContentError").addClass("block flex items-center gap-1 text-red-600");
    errcount++;
  }
  if (!workloc) {
    $("#edit-workLocation").addClass("bg-red-100  border-red-400");
    $(".LocError").removeClass("hidden");
    $(".LocError").addClass("block flex items-center gap-1 text-red-600");
    errcount++;
  }
  $(".dateError").text("Please Complete the Fields");
  return new Promise((resolve, reject) => {
    if (endMonthYear && endMonthYear < startMonthYear) {
      $("#edit-EndMonthYear").val("");
      $("#edit-StartMonthYear").val("");
      $("#edit-EndMonthYear").addClass("bg-red-100  border-red-400");
      $("#edit-StartMonthYear").addClass("bg-red-100  border-red-400");
      $(".dateError").removeClass("hidden");
      $(".dateError").addClass("block flex items-center gap-1 text-red-600");
      $(".dateError").text(
        "Invalid Date. End date must not be earlier than Start date."
      );
      reject("Invalid Date. End date must not be earlier than Start date.");
      return;
    }
    if (errcount > 0) {
      reject("Complete all fields");
      return;
    }
    $.ajax({
      type: "POST",
      url: "php/update_work_history.php",
      data: {
        date_monthYearStart: startMonthYear,
        date_monthYearEnd: endMonthYear,
        comp_name: compName,
        comp_business: compBusiness,
        business_cont: businesscont,
        work_loc: workloc,
        work_histID: editID,
      },
      dataType: "json",
      success: function (response) {
        const res = response;
        resolve(res);
      },
      error: function (xhr, status, error) {
        if (xhr.status === 404) {
          reject("Not Found Error: The requested resource was not found.");
        } else if (xhr.status === 500) {
          reject("Internal Server Error: There was a server error.");
        } else {
          reject("An unspecified error occurred while updating dispatch data.");
        }
      },
    });
  });
}

function computeTotalDays() {
  var from = new Date($("#editentryDateJ").val());
  var to = new Date($("#editentryDateP").val());

  if (!isNaN(from.getTime()) && !isNaN(to.getTime())) {
    var differenceInTime = to.getTime() - from.getTime();
    var differenceInDays =
      Math.round(differenceInTime / (1000 * 3600 * 24)) + 1;

    $("#editentryDays").html(differenceInDays);
  }
}
function getEditDetails(editID) {
  const editItem = dHistory.find((item) => parseInt(item.id) === editID);
  var loc = editItem["locationName"];
  var japan = editItem["fromDate"];
  var parsedDateJap = new Date(japan);

  var formattedDateJap =
    parsedDateJap.getFullYear() +
    "-" +
    ("0" + (parsedDateJap.getMonth() + 1)).slice(-2) +
    "-" +
    ("0" + parsedDateJap.getDate()).slice(-2);
  var ph = editItem["toDate"];
  var parsedDatePh = new Date(ph);
  var formattedDatePh =
    parsedDatePh.getFullYear() +
    "-" +
    ("0" + (parsedDatePh.getMonth() + 1)).slice(-2) +
    "-" +
    ("0" + parsedDatePh.getDate()).slice(-2);

  var total = editItem["duration"];

  $("#editentryDateJ").val(formattedDateJap);
  $("#editentryDateJ").attr("max", formattedDatePh);
  $("#editentryDateP").val(formattedDatePh);
  $("#editentryDateP").attr("min", formattedDateJap);
  $("#editentryLocation option:contains(" + loc + ")").prop("selected", true);
  $(" #editentryDays").html(total);
}
function getEditWorkHistDetails(editworkID) {
  const editItem = wHistory.find((item) => parseInt(item.id) === editworkID);
  var st_year = editItem["start_year"];
  var st_month = editItem["start_month"];
  var end_year = editItem["end_year"];
  var end_month = editItem["end_month"];
  var comp_name = editItem["comp_name"];
  var comp_business = editItem["comp_business"];
  var business_cont = editItem["business_cont"];
  var work_loc = editItem["work_loc"];
  let newStMonth = "";
  let newEndMonth = "";

  if (st_month < 10) {
    newStMonth = "0" + st_month;
  } else {
    newStMonth = st_month;
  }
  if (end_month < 10) {
    newEndMonth = "0" + end_month;
  } else {
    newEndMonth = end_month;
  }
  const stMonthYear = `${st_year}-${newStMonth}`;
  const endMonthYear = `${end_year}-${newEndMonth}`;
  $("#edit-StartMonthYear").val(stMonthYear);
  $("#edit-EndMonthYear").val(endMonthYear);
  $("#edit-companyName").val(comp_name);
  $("#edit-companyBusiness").val(comp_business);
  $("#edit-businessContent").val(business_cont);
  $("#edit-workLocation").val(work_loc);
}
function getYearly() {
  const empID = $("#empSel").find("option:selected").attr("emp-id");
  return new Promise((resolve, reject) => {
    if (empID === undefined) {
      resolve([]);
    }
    $.ajax({
      type: "POST",
      url: "php/get_yearly.php",
      data: {
        empID: empID,
      },
      dataType: "json",
      success: function (response) {
        const yrly = response;
        resolve(yrly);
      },
      error: function (xhr, status, error) {
        if (xhr.status === 404) {
          reject("Not Found Error: The requested resource was not found.");
        } else if (xhr.status === 500) {
          reject("Internal Server Error: There was a server error.");
        } else {
          reject("An unspecified error occurred while fetching yearly data.");
        }
      },
    });
  });
}

function fillYearly(yrl) {
  var x = 1;
  var yrRow = `<tr class='d-none'></tr><tr class='d-none'>
  <tr class='d-none'><td data-f-name='Arial' data-f-sz='9' data-f-bold='true' data-a-h='center' data-a-v='middle' data-b-a-s='thin' data-b-a-c='000000'>Year</td>
  <td data-f-name="Arial" data-f-sz="9" data-f-bold="true" data-a-h="center" data-a-v="middle" 	data-b-a-s="thin" data-b-a-c="000000">Total Days in Japan</td> </tr>`;
  Object.entries(yrl).forEach(([key, value]) => {
    $(`#y${x}`).text(key);

    $(`#y${x}-days`).text(value);
    if (value > 183) {
      $(`#y${x}-days`).addClass("redText");
      yrRow += `<tr class='d-none'><td data-f-name='Arial' data-f-sz='9' data-a-h='center' data-a-v='middle' data-b-a-s='thin' data-b-a-c='000000'>${key}</td><td data-f-name='Arial' data-f-sz='9' data-a-h='center' data-a-v='middle' data-b-a-s='thin' data-b-a-c='000000' data-f-color='FFFF0000'>${value}</td></tr>`;
    } else {
      $(`#y${x}-days`).removeClass("redText");
      yrRow += `<tr class='d-none'><td data-f-name='Arial' data-f-sz='9' data-a-h='center' data-a-v='middle' data-b-a-s='thin' data-b-a-c='000000'>${key}</td><td data-f-name='Arial' data-f-sz='9' data-a-h='center' data-a-v='middle' data-b-a-s='thin' data-b-a-c='000000'>${value}</td></tr>`;
    }

    x++;
  });
  $("#histTable").append(yrRow);
}
function getYears() {
  const currentYear = new Date().getFullYear();
  const previousYear = currentYear - 1;
  const nextYear = currentYear + 1;
  $("#y1").text(previousYear);
  $("#y2").text(currentYear);
  $("#y3").text(nextYear);
}
function exportTable() {
  const empID = $("#empSel").find("option:selected").attr("emp-id");
  const ename = arrangeName($("#empSel").val());
  TableToExcel.convert(document.getElementById("histTable"), {
    name: `Dispatch_History_${empID}.xlsx`,
    sheet: {
      name: `${ename}`,
    },
  });
}
function arrangeName(nme) {
  let rearrangedName = "";
  let nameParts = nme.split(", "); // Split the string into an array using ', ' as the separator
  rearrangedName = nameParts[1] + " " + nameParts[0]; // Concatenate the parts in the desired order
  return rearrangedName;
}
function toggleLoadingAnimation(show) {
  if (show) {
    $("#loadingAnimation").remove();
    // Append to body with fixed + high z-index so it stacks above Bootstrap modals (z-index 1055)
    $("body").append(`
        <div class="fixed inset-0 backdrop-blur-sm bg-gray/30 justify-center items-center flex-col pb-5 flex" id="loadingAnimation" style="z-index: 2000;">
            <div class="relative">
                <div class="grayscale-[70%] w-[400px]">
                    <img src="images/Frame 1.gif" alt="loader" class="w-full" />
                </div>
                <div class="absolute bottom-0 flex-col w-full text-center flex justify-center items-center gap-2">
                    <div class="title fw-semibold fs-5">
                        Loading data . . .
                    </div>
                    <div class="text">
                        Please wait while we fetch the employee details.
                    </div>
                </div>
            </div>
        </div>
    `);
  } else {
    $("#loadingAnimation").remove();
  }
}
//3 TYPES OF TOAST TO USE(success, error, warn)
//EXAMPLE showToast("error", "error message eto")
function showToast(type, str) {
  let toast = document.createElement("div");
  if (type === "success") {
    toast.classList.add("toasty");
    toast.classList.add("success");
    toast.innerHTML = `
    <i class='bx bx-check text-xl text-[var(--tertiary)]'></i>
  <div class="flex flex-col py-3">
    <h5 class="text-md font-semibold leading-2">Success</h5>
    <p class="text-gray-600 text-sm">${str}</p>
    <span><i class='rmvToast bx bx-x absolute top-[10px] right-[10px] text-[16px] cursor-pointer' ></i></span>
  </div>
    `;
  }
  if (type === "error") {
    toast.classList.add("toasty");
    toast.classList.add("error");
    toast.innerHTML = `
    <i class='bx bx-x text-xl text-[var(--red-color)]'></i>
  <div class="flex flex-col py-3">
    <h5 class="text-md font-semibold leading-2">Error</h5>
    <p class="text-gray-600 text-sm">${str}</p>
    <span><i class='rmvToast bx bx-x absolute top-[10px] right-[10px] text-[16px] cursor-pointer' ></i></span>
  </div>
    `;
  }
  if (type === "warn") {
    toast.classList.add("toasty");
    toast.classList.add("warn");
    toast.innerHTML = `
    <i class='bx bx-info-circle text-lg text-[#ffaa33]'></i>
    <div class="flex flex-col py-3">
      <h5 class="text-md font-semibold leading-2">Warning</h5>
      <p class="text-gray-600 text-sm">${str}</p>
      <span><i class='rmvToast bx bx-x absolute top-[10px] right-[10px] text-[16px] cursor-pointer' ></i></span>
    </div>
      `;
  }
  $(".toastBox").append(toast);

  setTimeout(() => {
    toast.remove();
  }, 8000);
}
function logOut() {
  return new Promise((resolve, reject) => {
    $.ajax({
      type: "GET",
      url: "global/logout.php",
      dataType: "json",
      success: function (response) {
        const res = response;
        resolve(res);
      },
      error: function (xhr, status, error) {
        if (xhr.status === 404) {
          reject("Not Found Error: The requested resource was not found.");
        } else if (xhr.status === 500) {
          reject("Internal Server Error: There was a server error.");
        } else {
          reject("An unspecified error occurred while logging out.");
        }
      },
    });
  });
}

//#endregion
