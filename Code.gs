
function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);

    const allowedTopics = [
      "gejala",
      "pencegahan",
      "penularan",
      "vaksinasi"
    ];

    const topic = String(data.topic || "").toLowerCase();
    const rating = Number(data.rating);

    if (!allowedTopics.includes(topic)) {
      throw new Error("Topik tidak valid");
    }

    if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
      throw new Error("Nilai harus 1 sampai 5");
    }

    const sheet = SpreadsheetApp
      .getActiveSpreadsheet()
      .getSheetByName("Evaluasi");

    if (!sheet) {
      throw new Error("Sheet Evaluasi belum tersedia");
    }

    sheet.appendRow([
      new Date(),
      topic,
      rating
    ]);

    return ContentService
      .createTextOutput(JSON.stringify({
        success: true,
        message: "Evaluasi berhasil disimpan"
      }))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (error) {
    return ContentService
      .createTextOutput(JSON.stringify({
        success: false,
        message: error.message
      }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

