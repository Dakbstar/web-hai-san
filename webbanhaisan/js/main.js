

(function () {
  "use strict";

  
  var cacNutMua = document.querySelectorAll(".nut-mua");
  var i;
  for (i = 0; i < cacNutMua.length; i++) {
    cacNutMua[i].addEventListener("click", function () {
      var ten = this.getAttribute("data-ten") || "sản phẩm";
      var gia = this.getAttribute("data-gia") || "";
      var loiNhan = "";
      loiNhan = "Cảm ơn bạn đã chọn món: " + ten;
      if (gia) {
        loiNhan = loiNhan + "\nGiá tham khảo: " + gia;
      }
      loiNhan = loiNhan + "\n\nĐây là website demo cho môn học — chưa kết nối thanh toán thật.";
      alert(loiNhan);
    });
  }

  
  var khungDau = document.querySelector(".khung-dau-trang");
  var nguongCuon = 40;

  function capNhatHeaderTheoCuon() {
    if (!khungDau) return;
    if (window.scrollY > nguongCuon) {
      khungDau.classList.add("dau-trang-thu-nho");
    } else {
      khungDau.classList.remove("dau-trang-thu-nho");
    }
  }

  window.addEventListener("scroll", capNhatHeaderTheoCuon, { passive: true });
  capNhatHeaderTheoCuon();

  
  var formTim = document.querySelector(".form-tim-kiem");
  if (formTim) {
    formTim.addEventListener("submit", function (e) {
      e.preventDefault();
      var oNhap = formTim.querySelector(".o-tim-kiem");
      var tuKhoa = "";
      if (oNhap && oNhap.value) {
        tuKhoa = oNhap.value.trim();
      }
      if (tuKhoa) {
        alert('Bạn vừa tìm: "' + tuKhoa + '"\nTrang demo: kết quả tìm kiếm thật cần backend — ở đây chỉ minh họa JS.');
      } else {
        alert("Bạn hãy nhập tên món hải sản cần tìm.");
      }
    });
  }

  
  var cacFormBanTin = document.querySelectorAll(".form-ban-tin");
  for (i = 0; i < cacFormBanTin.length; i++) {
    cacFormBanTin[i].addEventListener("submit", function (e) {
      e.preventDefault();
      var emailInput = this.querySelector('input[type="email"]');
      var email = "";
      if (emailInput && emailInput.value) {
        email = emailInput.value.trim();
      }
      if (email) {
        alert("Đã ghi nhận email: " + email + "\n(Bản tin chỉ là minh họa — không gửi email thật.)");
      } else {
        alert("Vui lòng nhập email hợp lệ.");
      }
    });
  }

  
  var cacFormLienHe = document.querySelectorAll(".form-lien-he-chi-tiet");
  for (i = 0; i < cacFormLienHe.length; i++) {
    cacFormLienHe[i].addEventListener("submit", function (e) {
      e.preventDefault();
      var hoTen = this.querySelector("#ho-ten-khach");
      var email = this.querySelector("#email-khach");
      var noiDung = this.querySelector("#noi-dung-lien-he");
      var ten = "";
      var mail = "";
      var nd = "";
      if (hoTen && hoTen.value) {
        ten = hoTen.value.trim();
      }
      if (email && email.value) {
        mail = email.value.trim();
      }
      if (noiDung && noiDung.value) {
        nd = noiDung.value.trim();
      }
      if (!ten || !mail || !nd) {
        alert("Vui lòng điền đủ họ tên, email và nội dung nhắn.");
        return;
      }
      alert("Đã nhận tin nhắn từ: " + ten + "\nEmail: " + mail + "\n\n(Trang demo — không lưu dữ liệu lên máy chủ.)");
      this.reset();
    });
  }

  
  var nutDanhMuc = document.querySelector(".nut-danh-muc-gia");
  if (nutDanhMuc && nutDanhMuc.tagName === "BUTTON") {
    nutDanhMuc.addEventListener("click", function () {
      alert("Ở trang mẫu có menu dropdown danh mục.\nỞ bài của em, các món chính nằm ở Trang chủ / Sản phẩm — nút này chỉ để giống layout tham khảo.");
    });
  }

  
  var khungLoc = document.querySelector(".hang-cong-cu-loc");
  if (khungLoc) {
    var theSanPham = document.querySelectorAll(".the-hai-san-co-loc");
    var oLocTen = khungLoc.querySelector(".o-loc-ten");
    var formLoc = khungLoc.querySelector(".form-loc-san-pham");
    var nutDm = khungLoc.querySelectorAll(".nut-loc-dm");
    var dongDem = document.getElementById("dong-dem-ket-qua");
    var dmDangChon = "";

    function layChuoiTimKiem() {
      var ketQua = "";
      if (oLocTen && oLocTen.value) {
        ketQua = oLocTen.value.trim().toLowerCase();
      }
      return ketQua;
    }

    function theCoKhopTimKiem(the) {
      var q = layChuoiTimKiem();
      if (!q) return true;
      var hop = the.textContent || "";
      var hopThuong = hop.toLowerCase();
      var viTri = hopThuong.indexOf(q);
      if (viTri !== -1) {
        return true;
      } else {
        return false;
      }
    }

    function theCoKhopDm(the) {
      if (!dmDangChon) return true;
      var dataDm = the.getAttribute("data-dm") || "";
      if (dataDm === dmDangChon) {
        return true;
      } else {
        return false;
      }
    }

    function apDungLoc() {
      var dem = 0;
      var j;
      for (j = 0; j < theSanPham.length; j++) {
        var the = theSanPham[j];
        var hienDm = theCoKhopDm(the);
        var hienTimKiem = theCoKhopTimKiem(the);
        var hien = false;
        if (hienDm && hienTimKiem) {
          hien = true;
        }
        if (hien) {
          the.style.display = "block";
          dem = dem + 1;
        } else {
          the.style.display = "none";
        }
      }
      if (dongDem) {
        var chuoiDem = "Hiển thị " + dem + " / " + theSanPham.length + " món";
        if (dmDangChon) {
          chuoiDem = chuoiDem + " (đang lọc nhóm)";
        }
        dongDem.textContent = chuoiDem;
      }
    }

    for (i = 0; i < nutDm.length; i++) {
      nutDm[i].addEventListener("click", function () {
        dmDangChon = this.getAttribute("data-dm") || "";
        var k;
        for (k = 0; k < nutDm.length; k++) {
          if (nutDm[k] === this) {
            nutDm[k].classList.add("dang-chon");
          } else {
            nutDm[k].classList.remove("dang-chon");
          }
        }
        apDungLoc();
      });
    }

    if (formLoc) {
      formLoc.addEventListener("submit", function (e) {
        e.preventDefault();
        apDungLoc();
      });
    }

    if (oLocTen) {
      oLocTen.addEventListener("input", function () {
        apDungLoc();
      });
    }

    apDungLoc();
  }
})();
