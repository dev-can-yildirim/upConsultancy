const fetchData = async (key) => {
  try {
    const response = await fetch(new URL("../db.json", import.meta.url));
    const data = await response.json();
    return data[key];
  } catch (error) {
    console.error("Veri bulunamadi", error);
    return null;
  }
};

export default fetchData;
