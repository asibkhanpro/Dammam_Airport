(function ($) {
  "use strict";

  // ------- Prealoder ------
  $(window).on("load", function () {
    $("#preloader").delay(300).fadeOut("slow");
  });

  $(document).ready(function () {

    $(document).ready(function () {
      // When lang_select_btn is clicked, fade in the language_wrap
      $(".lang_select_btn").on("click", function () {
        $(".language_wrap").fadeIn();
      });

      // Select one .select_lang at a time
      $(".select_lang").on("click", function () {
        $(".select_lang").removeClass("selected"); // remove from others
        $(this).addClass("selected"); // add to clicked one

        // Get img src and text from selected language
        const newImgSrc = $(this).find(".sel_lang_left img").attr("src");
        const newText = $(this).find(".short_name").text();

        // Update the lang_select_btn image and text
        $(".lang_select_btn img.flag_img").attr("src", newImgSrc);
        $(".lang_select_btn .flag_name").text(newText);
      });

      // On clicking apply_changes
      $(".apply_changes").on("click", function () {
        // Find the selected language
        const selected = $(".select_lang.selected");

        if (selected.length) {
          // Get img src and text from selected language
          const newImgSrc = selected.find(".sel_lang_left img").attr("src");
          const newText = selected.find(".short_name").text();

          // Update the lang_select_btn image and text
          $(".lang_select_btn img.flag_img").attr("src", newImgSrc);
          $(".lang_select_btn .flag_name").text(newText);

          // Hide the language selection popup
          $(".language_wrap").fadeOut();
        } else {
          alert("Please select a language first.");
        }
      });

      // Optional: clicking outside .language_wrap hides it
      $(document).on("click", function (e) {
        if (
          !$(e.target).closest(".language_selector").length &&
          $(".language_wrap").is(":visible")
        ) {
          $(".language_wrap").fadeOut();
        }
      });

      // language_overlay
      $(".language_overlay").on("click", function () {
        $(".language_wrap").fadeOut();
      });
    });

    $(document).ready(function () {
      const fileInput = $("#upload_imgpdf");
      const fileNameDisplay = $(".replace_file_name");
      const uploadForm = $(".upload_form");

      // Handle file selection (click or drop)
      function handleFile(file) {
        if (!file) return;
        fileNameDisplay.text(file.name);
      }

      // On browse
      fileInput.on("change", function () {
        handleFile(this.files[0]);
      });

      // Drag over effect
      uploadForm.on("dragover", function (e) {
        e.preventDefault();
        e.stopPropagation();
        $(this).addClass("dragging");
      });

      // Drag leave effect
      uploadForm.on("dragleave", function (e) {
        e.preventDefault();
        e.stopPropagation();
        $(this).removeClass("dragging");
      });

      // On drop
      uploadForm.on("drop", function (e) {
        e.preventDefault();
        e.stopPropagation();
        $(this).removeClass("dragging");

        const files = e.originalEvent.dataTransfer.files;
        if (files.length) {
          fileInput[0].files = files; // Set dropped file to input
          handleFile(files[0]);
        }
      });
    });

    $(function () {
      function validateForm($form) {
        let isValid = true;

        $form.find(".form_group").each(function () {
          const $group = $(this);
          const $input = $group.find(".form_control");
          const value = $.trim($input.val());

          if (value === "") {
            $group.addClass("warning");
            $group.find(".warning_msg").removeClass("d-none");
            isValid = false;
          } else {
            $group.removeClass("warning");
            $group.find(".warning_msg").addClass("d-none");
          }
        });

        return isValid;
      }

      // Add input event listeners to all form controls
      $(document).on("input", ".form_control", function () {
        const $group = $(this).closest(".form_group");
        const value = $.trim($(this).val());

        if (value !== "") {
          $group.removeClass("warning");
          $group.find(".warning_msg").addClass("d-none");
        }
      });

      $(".submit_button").on("click", function (e) {
        e.preventDefault();
        const $form = $(this).closest(".contact_form");

        if (validateForm($form)) {
          // Form is valid — submit or process here
          console.log("Form submitted");
          // $form.submit(); // if you want normal submission
        }
      });
    });


    // box
    $('.box').on('click', function () {
      $('.box').removeClass('selected');
      $(this).addClass('selected');
    });

  });
})(jQuery);
