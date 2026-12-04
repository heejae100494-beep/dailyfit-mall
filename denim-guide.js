const DenimGuide = (() => {
  const storageKey = "dailyfit-mall:denim-guide";
  const sizes = ["S", "M", "L", "XL"];
  const columns = ["허리", "엉덩이", "허벅지", "밑위", "총장"];
  const productMeasurements = {
    cols: ["허리", "허벅지", "밑위", "총장"],
    rows: { S: [72, 31, 28, 100], M: [76, 32.5, 29, 101], L: [80, 34, 30, 102] }
  };
  const heightNotes = [
    [155, "신발신고 끌림 확인", "밑단이 길게 느껴질 수 있어 신발과 함께 끌림을 확인해 보세요."],
    [160, "발등 덮임", "밑단이 발등을 덮는 정도와 신발 굽 높이를 함께 확인해 보세요."],
    [165, "발등 닿음", "밑단이 발등에 닿는지, 원하는 여유가 있는지 확인해 보세요."],
    [170, "총장 비교", "밑단을 길게 입고 싶다면 즐겨 입는 팬츠의 총장과 비교해 보세요."]
  ];

  function heightKeyword(record, [height, defaultKeyword, defaultNote]) {
    const keyword = record?.keywords?.[height];
    if (typeof keyword === "string" && keyword.trim()) return keyword.trim();
    const comment = record?.comments?.[height];
    return typeof comment === "string" && comment !== defaultNote ? "기장 확인" : defaultKeyword;
  }

  function read() {
    try {
      const record = JSON.parse(localStorage.getItem(storageKey));
      return typeof record?.approved === "boolean" ? record : null;
    } catch {
      return null;
    }
  }

  function save(record) {
    localStorage.setItem(storageKey, JSON.stringify(record));
  }

  return { storageKey, sizes, columns, productMeasurements, heightNotes, heightKeyword, read, save };
})();
