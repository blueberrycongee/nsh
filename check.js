await app.scroll("id:list", -360);
for (const row of [3, 9, 3]) {
  if (row === 9) await app.scroll("id:list", 360);
  if (row === 3 && app.texts()[0] === "Pressed copy9") await app.scroll("id:list", -360);
  await app.hover("id:bubble" + row);
  for (const action of ["more","copy"]) {
    const name = action + row;
    await app.hover("id:" + name);
    await app.press("id:" + name);
    await app.wait(120);
    console.log(name, app.layout("id:" + name), app.viewStyle("id:" + name), app.texts()[0]);
    expect(app.texts()[0]).toBe("Pressed " + name);
    expect(app.viewStyle("id:" + name).backgroundColor).toBe("#bedbffff");
  }
}
