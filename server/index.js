import("./app.js").catch((e) => {
  console.error("Yora:", e.code || e.message);
  process.exit(1);
});
