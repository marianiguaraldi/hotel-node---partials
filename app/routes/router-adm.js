router.get("/adm-cliente-list", (req, res) => {
    res.render("pages/adm-cliente-list");
});
 
 
// =========================
// DELETAR
// =========================
router.get("/adm-cliente-del", (req, res) => {
    res.render("pages/adm-cliente-del");
});
 
 
module.exports = router;