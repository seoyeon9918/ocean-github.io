// 01.메인영역 시작 --------------------------------------------------------------------
const topButton = document.querySelector("#topButton");
topButton.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});
// 상단바 가상 링크 이동 방지
const topbarLinks = document.querySelectorAll(
  ".detail-topbar a"
);
topbarLinks.forEach(link => {
  link.addEventListener("click", event => {
    event.preventDefault();
  });
});
// 01.메인영역 끝 --------------------------------------------------------------------


// 02.상세페이지 영역 시작 --------------------------------------------------------------------
const detailGalleryImages = {
 "01": [
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796710348/01_dp_01_sl8chp.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796710383/01_dp_02_vmfrkk.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796710360/01_dp_03_mkpjc0.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796710372/01_dp_04_ckvu0j.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796710442/01_dp_05_tthvo2.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796710395/01_dp_06_i7fnfe.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796710407/01_dp_07_y5t7ui.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796710454/01_dp_08_quemhs.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796710419/01_dp_09_dcfhcm.jpg"
],
"02": [
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796711158/02_dp_01_ur5xih.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796711168/02_dp_02_g5ncka.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796711238/02_dp_03_whpdwo.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796711424/02_dp_04_yzk9wh.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796711215/02_dp_05_rrmd5p.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796711226/02_dp_06_apkrrt.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796711192/02_dp_07_utfano.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796711203/02_dp_08_kbenwb.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796711180/02_dp_09_guvzc2.jpg"
],
"03": [
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796711608/03_dp_01_yclt0h.webp",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796711621/03_dp_02_f2bwy8.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796711633/03_dp_03_hpfw2w.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796711487/03_dp_04_dpe3m7.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796711499/03_dp_05_icpslm.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796711511/03_dp_06_q7d6qj.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796711535/03_dp_07_xtexw8.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796711523/03_dp_08_mubb8l.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796711547/03_dp_09_zsewcf.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796711559/03_dp_10_xjmz7y.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796711571/03_dp_11_ba1dkh.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796711584/03_dp_12_almj3q.jpg"
],
"04": [
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796711747/04_dp_01_aoabf1.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796711812/04_dp_02_j7tni5.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796711878/04_dp_03_r7m7ma.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796711773/04_dp_04_hj2nkn.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796711760/04_dp_05_uqzehr.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796711865/04_dp_06_deqpsx.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796711786/04_dp_07_axclbf.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796711800/04_dp_08_a2ukuo.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796711838/04_dp_09_mwtpcy.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796711825/04_dp_10_gtwpmf.jpg"
],
"05": [
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796711975/05_dp_01_mwnkgx.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796711893/05_dp_02_jyolq9.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796711920/05_dp_03_mzsyrs.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796711906/05_dp_04_edxrtf.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796711947/05_dp_05_fjvfov.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796711988/05_dp_06_py9aig.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796711934/05_dp_07_dzvmak.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796711961/05_dp_08_ph1zj6.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796712000/05_dp_09_bqbckk.jpg"
],
"06": [
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796712338/06_dp_01_v34lij.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796712277/06_dp_02_gccdm4.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796712386/06_dp_03_zzjezw.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796712350/06_dp_04_slsj8y.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796712302/06_dp_05_trqhmb.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796712314/06_dp_06_jghwwh.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796712362/06_dp_07_lehwyn.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796712374/06_dp_08_ogloms.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796712289/06_dp_09_cs6wdx.jpg"
],
"07": [
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796712508/07_dp_01_igkpp8.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796712399/07_dp_02_lmecxn.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796712411/07_dp_03_lthrfq.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796712424/07_dp_04_b9qgzc.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796712496/07_dp_05_hqqi2j.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796712436/07_dp_06_piim5j.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796712472/07_dp_07_k5oqd2.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796712448/07_dp_08_lwdzbt.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796712460/07_dp_09_wegml0.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796712533/07_dp_10_kmk3nv.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796712521/07_dp_11_fcgmyd.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796712545/07_dp_12_lfv8jo.jpg"
],
"08": [
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796712607/08_dp_01_rs3wch.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796712633/08_dp_02_byhj4p.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796712646/08_dp_03_a2frig.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796712660/08_dp_04_wtdem1.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796712558/08_dp_05_eryngw.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796712620/08_dp_06_q8m8dk.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796712594/08_dp_07_zzayek.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796712582/08_dp_08_du0gyt.jpg"
],
"09": [
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796718200/251118_osy_bnt196_01_hxgd5u.gif",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796718187/251118_osy_bnt196_02_lpcbfg.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796718086/251118_osy_bnt196_03-1_it6rrq.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796718161/251118_osy_bnt196_03_kfwlnp.webp",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796717960/251118_osy_bnt196_03-2_xf0iqi.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796718073/251118_osy_bnt196_04_fvwkk1.webp",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796717998/251118_osy_bnt196_05_k8gixc.webp",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796718174/251118_osy_bnt196_06_ewns5q.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796718123/251118_osy_bnt196_07_xbnuqd.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796718035/251118_osy_bnt196_08_sufmpp.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796718149/251118_osy_bnt196_09_lpoj5a.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796718023/251118_osy_bnt196_10_y2dyn9.webp",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796717973/251118_osy_bnt196_11_cyltzv.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796718111/251118_osy_bnt196_12_bu6iwh.webp",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796717985/251118_osy_bnt196_13_hgw4wr.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796718060/251118_osy_bnt196_14_wwsuxj.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796718098/251118_osy_bnt196_15_zwtbuv.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796718136/251118_osy_bnt196_16_tlv2yk.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796718048/251118_osy_bnt196_17_zmldlp.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796718010/251118_osy_bnt196_18_yn68wg.jpg"
],
"10": [
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796718451/251110_osy_bnt193_01_zywkcc.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796718425/251110_osy_bnt193_02_moj9pb.webp",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796718490/251110_osy_bnt193_03_soyfkl.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796718316/251110_osy_bnt193_04_avbnvv.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796718302/251110_osy_bnt193_05_zfdatf.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796718247/251110_osy_bnt193_06_ol6rww.gif",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796718288/251110_osy_bnt193_07_jvaamz.gif",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796718344/251110_osy_bnt193_08_ttbv9b.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796718329/251110_osy_bnt193_09_ijyzvb.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796718275/251110_osy_bnt193_10_jcyn2h.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796718464/251110_osy_bnt193_11_hxmtqj.webp",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796718234/251110_osy_bnt193_12_ehwmpl.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796718477/251110_osy_bnt193_13_xah5wk.webp",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796718261/251110_osy_bnt193_14_k4mf7r.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796718386/251110_osy_bnt193_15_z4ede6.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796718412/251110_osy_bnt193_20_jcuhec.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796718438/251110_osy_bnt193_25_gwhhv3.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796718503/251110_osy_bnt193_26_xq5o4f.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796718373/251110_osy_bnt193_30_pw4ryl.jpg"
],
"11": [
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796718680/250922_osy_betterjeans283_01_dlr3yc.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796718783/250922_osy_betterjeans283_02_xtjv5q.gif",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796718666/250922_osy_betterjeans283_03_xj4hnq.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796718638/250922_osy_betterjeans283_04_vfhilk.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796718722/250922_osy_betterjeans283_05_st0hk0.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796718708/250922_osy_betterjeans283_06_m5pal3.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796718693/250922_osy_betterjeans283_07_wqgk42.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796718611/250922_osy_betterjeans283_08_j2srw0.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796718625/250922_osy_betterjeans283_09_ec8akc.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796718598/250922_osy_betterjeans283_10_o0sp39.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796718769/250922_osy_betterjeans283_11_gisspr.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796718652/250922_osy_betterjeans283_12_ohacfl.jpg"
],
"12": [
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796718976/250930_osy_bnt25fw719jp_01_kggfo6.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796719028/250930_osy_bnt25fw719jp_02_zfsrmc.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796718956/250930_osy_bnt25fw719jp_03_jjh2v4.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796719041/250930_osy_bnt25fw719jp_04_xk7cfk.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796718925/250930_osy_bnt25fw719jp_05_nju6cy.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796718940/250930_osy_bnt25fw719jp_06_pqvrhg.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796718841/250930_osy_bnt25fw719jp_07_nxqbxp.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796718814/250930_osy_bnt25fw719jp_08_zkmq5v.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796718989/250930_osy_bnt25fw719jp_09_xuuwim.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796718911/250930_osy_bnt25fw719jp_10_avfhia.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796718868/250930_osy_bnt25fw719jp_11_rmsuwd.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796718855/250930_osy_bnt25fw719jp_12_vhdpft.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796719015/250930_osy_bnt25fw719jp_13_r3cazu.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796718827/250930_osy_bnt25fw719jp_14_ur1mgk.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796718882/250930_osy_bnt25fw719jp_15_ncw6wt.jpg"
],
"13": [
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796719759/251112_osy_bnt711_01_okp9ym.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796719734/251112_osy_bnt711_02_m3zmlp.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796719357/251112_osy_bnt711_03_hhyed4.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796719747/251112_osy_bnt711_04_sh3x3n.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796719204/251112_osy_bnt711_05_zhsdec.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796719302/251112_osy_bnt711_06_fl7voq.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796719344/251112_osy_bnt711_07_qsvmce.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796719289/251112_osy_bnt711_08_dpc07x.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796719275/251112_osy_bnt711_09_wf4gky.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796719260/251112_osy_bnt711_10_rgxacs.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796719219/251112_osy_bnt711_11_snbriy.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796719370/251112_osy_bnt711_12_uxdwlj.webp",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796719232/251112_osy_bnt711_13_myr9kb.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796719246/251112_osy_bnt711_14_flq1sw.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796719396/251112_osy_bnt711_15_qp2qzn.webp",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796719409/251112_osy_bnt711_16_hxttru.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796719422/251112_osy_bnt711_17_sj05q8.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796719435/251112_osy_bnt711_18_nwuqqk.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796719448/251112_osy_bnt711_19_efdavp.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796719463/251112_osy_bnt711_20_jlkule.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796719476/251112_osy_bnt711_21_ka7lq8.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796719489/251112_osy_bnt711_22_nns3jx.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796719592/251112_osy_bnt711_23_hbk3sn.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796719540/251112_osy_bnt711_24_dldbda.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796719502/251112_osy_bnt711_25_mpha8h.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796719514/251112_osy_bnt711_26_jg87fo.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796719527/251112_osy_bnt711_27_deump1.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796719605/251112_osy_bnt711_28_hqqyjc.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796719553/251112_osy_bnt711_29_alroz2.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796719579/251112_osy_bnt711_33_ssdnxi.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796719566/251112_osy_bnt711_34_rhkrys.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796719618/251112_osy_bnt711_35_wdiges.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796719630/251112_osy_bnt711_39_vlawco.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796719656/251112_osy_bnt711_40_a9hlfd.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796719643/251112_osy_bnt711_41_mqnisb.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796719772/251112_osy_bnt711_42_prpz6d.gif",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796719669/251112_osy_bnt711_43_x7bexu.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796719682/251112_osy_bnt711_44_qznmku.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796719695/251112_osy_bnt711_45_ilek6r.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796719708/251112_osy_bnt711_46_mlguv9.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796719721/251112_osy_bnt711_47_wpfipw.jpg"
],
"14": [
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796719929/251002_osy_bnt189_01_atzc67.webp",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796720058/251002_osy_bnt189_02_mawngr.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796720030/251002_osy_bnt189_03_yxyxh3.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796720132/251002_osy_bnt189_04_q1xohv.gif",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796719844/251002_osy_bnt189_05_v81fg9.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796720001/251002_osy_bnt189_06_dcglnt.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796719958/251002_osy_bnt189_07_dbzxxy.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796720044/251002_osy_bnt189_08_csbxdp.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796719972/251002_osy_bnt189_09_ld49ux.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796719943/251002_osy_bnt189_10_vmnqkr.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796719887/251002_osy_bnt189_11_gh1pcy.webp",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796719857/251002_osy_bnt189_12_ok7eze.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796719900/251002_osy_bnt189_13_pulqbs.webp",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796719872/251002_osy_bnt189_14_reyyp6.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796720073/251002_osy_bnt189_15_j07vyg.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796720087/251002_osy_bnt189_16_r1h2rl.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796719914/251002_osy_bnt189_17_z7x9xn.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796719987/251002_osy_bnt189_18_be8bcr.jpg"
],
"15": [
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796720550/251029_osy_22f854_04_nh7yxg.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796720590/251029_osy_22f854_05_rn6p01.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796720364/251029_osy_22f854_06_mucsnt.webp",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796720323/251029_osy_22f854_07_nyccge.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796720377/251029_osy_22f854_08_mpzbw3.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796720310/251029_osy_22f854_09_qxxkg3.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796720231/251029_osy_22f854_10_wxyb3z.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796720351/251029_osy_22f854_11_yn4irw.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796720245/251029_osy_22f854_12_dgmuy9.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796720260/251029_osy_22f854_13_jugw1q.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796720171/251029_osy_22f854_14_kkfbjh.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796720187/251029_osy_22f854_15_ydaeuc.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796720202/251029_osy_22f854_16_i1fzdm.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796720157/251029_osy_22f854_17_ukq6cf.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796720295/251029_osy_22f854_18_kk4ypa.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796720217/251029_osy_22f854_19_hrp0mj.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796720391/251029_osy_22f854_20_ptb59o.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796720404/251029_osy_22f854_24_elskj4.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796720417/251029_osy_22f854_25_ri1avj.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796720430/251029_osy_22f854_26_etap9k.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796720444/251029_osy_22f854_27_g9iqvo.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796720457/251029_osy_22f854_28_mtjlyj.webp",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796720470/251029_osy_22f854_29_dypjfo.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796720484/251029_osy_22f854_30_ayanu4.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796720497/251029_osy_22f854_31_xm8bnm.webp",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796720510/251029_osy_22f854_34_mhnufk.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796720604/251029_osy_22f854_35_szweqt.gif",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796720524/251029_osy_22f854_36_i8pe02.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796720537/251029_osy_22f854_37_ztovxf.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796720564/251029_osy_22f854_38_txone4.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796720577/251029_osy_22f854_39_nwe0ko.jpg"
],
"16": [
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796712039/251002_osy_bnt25fw784_01_csfnjz.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796712052/251002_osy_bnt25fw784_02_u342n6.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796712075/251002_osy_bnt25fw784_03_vdxn36.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796712089/251002_osy_bnt25fw784_04_ehlfd3.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796712102/251002_osy_bnt25fw784_05_sb7sce.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796712115/251002_osy_bnt25fw784_06_ax7ctm.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796712128/251002_osy_bnt25fw784_07_dm7o6m.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796712141/251002_osy_bnt25fw784_08_ldv18c.webp",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796712176/251002_osy_bnt25fw784_09_cbwkzy.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796712189/251002_osy_bnt25fw784_10_l2kdga.webp",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796712201/251002_osy_bnt25fw784_11_gcxjd2.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796712213/251002_osy_bnt25fw784_12_oergyv.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796712225/251002_osy_bnt25fw784_13_fp5oyg.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796712238/251002_osy_bnt25fw784_14_k379io.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796712250/251002_osy_bnt25fw784_15_kbkwuq.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796712262/251002_osy_bnt25fw784_16_ao1fsp.jpg"
],
"17": [
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796720788/250926_osy_bntnt158_01_shogj8.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796720744/250926_osy_bntnt158_02_rwzf1z.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796720759/250926_osy_bntnt158_03_jjfm6o.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796720728/250926_osy_bntnt158_04_uc1u98.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796720639/250926_osy_bntnt158_05_krsh65.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796720712/250926_osy_bntnt158_06_nxcmvq.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796720696/250926_osy_bntnt158_07_oudzyp.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796720682/250926_osy_bntnt158_08_ywzu8n.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796720669/250926_osy_bntnt158_09_an0ups.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796720653/250926_osy_bntnt158_10_sgby7n.jpg"
],
"18": [
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796721043/250605_osy_better266_01_c8pvfd.gif",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796720983/250605_osy_better266_02_lxa0tk.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796720997/250605_osy_better266_03_cpnrfm.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796720924/250605_osy_better266_04_cebp6d.gif",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796721029/250605_osy_better266_05_ezrslx.webp",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796721012/250605_osy_better266_06_jucghu.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796720953/250605_osy_better266_07_kgmtyv.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796720968/250605_osy_better266_08_grxtjc.jpg"
],
"19": [
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796721079/250328_osy_cottoncardigan_01_cd8xh9.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796721117/250328_osy_cottoncardigan_02_hxu2zm.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796721131/250328_osy_cottoncardigan_03_wydhg6.webp",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796721202/250328_osy_cottoncardigan_04_b8oui5.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796721157/250328_osy_cottoncardigan_05_o1cs2t.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796721102/250328_osy_cottoncardigan_06_dlquih.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796721233/250328_osy_cottoncardigan_07_ym2ykk.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796721172/250328_osy_cottoncardigan_08_wmmkjn.jpg"
],
"20": [
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796721344/250512_osy_bnts07_01_oq1bmm.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796721372/250512_osy_bnts07_02_kpd3w8.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796721292/250512_osy_bnts07_03_vntd5r.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796721427/250512_osy_bnts07_04_fpt8dr.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796721441/250512_osy_bnts07_05_htji1j.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796721358/250512_osy_bnts07_06_c5gys7.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796721277/250512_osy_bnts07_07_ljq8aq.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796721399/250512_osy_bnts07_08_xwcsx5.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796721262/250512_osy_bnts07_09_drbqal.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796721385/250512_osy_bnts07_10_dwspjc.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796721307/250512_osy_bnts07_11_s9jqox.jpg"
],
"21": [
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796721516/250903_osy_bnt294_02_dlffaz.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796721652/250903_osy_bnt294_03_bu2vcb.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796721666/250903_osy_bnt294_04_whnvti.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796721591/250903_osy_bnt294_05_lx5jc7.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796721679/250903_osy_bnt294_06_gyynsc.webp",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796721531/250903_osy_bnt294_07_rij5rd.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796721606/250903_osy_bnt294_08_mzf007.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796721576/250903_osy_bnt294_09_duskb4.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796721546/250903_osy_bnt294_10_m7d1mg.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796721561/250903_osy_bnt294_11_wdrpld.jpg"
],
"22": [
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796721910/251127_osy_kdgfj7262_01_zpix1y.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796721840/251127_osy_kdgfj7262_02_xwas4t.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796721895/251127_osy_kdgfj7262_03_eqzfrd.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796721810/251127_osy_kdgfj7262_04_fjxaqz.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796721854/251127_osy_kdgfj7262_05_jch0tq.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796721870/251127_osy_kdgfj7262_06_vgw1tu.webp",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796721796/251127_osy_kdgfj7262_07_bukn4d.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796721824/251127_osy_kdgfj7262_08_ewfx64.jpg"
],
"23": [
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796722158/251031_osy_736jp_02_csbxxq.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796722016/251031_osy_736jp_03_rlevtc.gif",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796722030/251031_osy_736jp_04_s0y8if.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796722144/251031_osy_736jp_05_klddil.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796721987/251031_osy_736jp_06_sjgnxl.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796721962/251031_osy_736jp_07_ij0x0b.webp",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796721930/251031_osy_736jp_08_wffs1p.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796722002/251031_osy_736jp_09_ae2saz.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796722172/251031_osy_736jp_10_yykn0o.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796722044/251031_osy_736jp_11_padmsu.gif",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796722059/251031_osy_736jp_12_qrn56z.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796722073/251031_osy_736jp_13-1_appy0v.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796722087/251031_osy_736jp_14_mwwt2u.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796722101/251031_osy_736jp_15_ldcjmf.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796722115/251031_osy_736jp_16_gsjhao.jpg",
  "https://res.cloudinary.com/dannjf5lf/image/upload/v1796722129/251031_osy_736jp_17_b6fouu.jpg"
]
};

const detailGalleryModal = document.getElementById("detailGalleryModal");
const detailGalleryModalContent = document.getElementById("detailGalleryModalContent");
const detailGalleryClose = document.getElementById("detailGalleryClose");
const detailGalleryCards = document.querySelectorAll(".detail-gallery-card");

function openDetailGallery(galleryId) {
  const images = detailGalleryImages[galleryId];
  if (!images || !detailGalleryModal || !detailGalleryModalContent) return;

  detailGalleryModalContent.innerHTML = images.map((src, index) => `
    <img src="${src}" alt="상세페이지 이미지 ${index + 1}" ${index === 0 ? 'fetchpriority="high"' : 'loading="lazy"'}>
  `).join("");

  detailGalleryModal.classList.add("is-open");
  detailGalleryModal.setAttribute("aria-hidden", "false");
  detailGalleryModalContent.scrollTop = 0;
}

function closeDetailGallery() {
  if (!detailGalleryModal || !detailGalleryModalContent) return;

  detailGalleryModal.classList.remove("is-open");
  detailGalleryModal.setAttribute("aria-hidden", "true");
  detailGalleryModalContent.innerHTML = "";
}

detailGalleryCards.forEach((card) => {
  card.addEventListener("click", () => openDetailGallery(card.dataset.galleryId));
});

if (detailGalleryClose) {
  detailGalleryClose.addEventListener("click", closeDetailGallery);
}

if (detailGalleryModal) {
  detailGalleryModal.addEventListener("click", (event) => {
    if (event.target === detailGalleryModal) closeDetailGallery();
  });
}

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && detailGalleryModal?.classList.contains("is-open")) {
    closeDetailGallery();
  }
});
// 02.상세페이지 영역 끝 --------------------------------------------------------------------