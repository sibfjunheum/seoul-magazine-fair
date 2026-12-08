// 서울잡지전 '페이퍼 플래그' 전시 참가 안내 — 4페이지 국문 신청 가이드를 영문으로 교체
// 사용법: 인디자인에서 문서를 연 채로 스크립트 패널에서 이 파일을 더블클릭.
// 'How to apply'로 시작하는 스토리 안에서만, 위에서부터 순서대로 국문 구절을 찾아 영문으로 바꿉니다.
// 각 구절의 글자 서식(크기, 굵기 등)은 그대로 유지됩니다. 실행 후 편집 > 실행 취소 한 번으로 전부 되돌릴 수 있습니다.
#target indesign
var PAIRS = [
 [
  "홈페이지 내 신청 가이드 및 FAQ 확인",
  "Read the application guide and FAQ on the website"
 ],
 [
  "구글폼을 통한 참가 신청",
  "Apply through the Google Form"
 ],
 [
  "~ 12월 28일(월) 자정(0시 0분) 마감",
  "Deadline: Monday 28 December 2026, 00:00 KST"
 ],
 [
  "잡지·진(Zine) 소개서 PDF 이메일 제출",
  "Email a PDF introducing your magazine or zine"
 ],
 [
  "※ 메일제목: [서울잡지전] 참가팀명",
  "※ Subject line: [서울잡지전] team name (copy the Korean tag as it is)"
 ],
 [
  "참가팀 발표",
  "Announcement of participants"
 ],
 [
  "2026년 12월 30일(수) 메일로 개별 안내",
  "Wednesday 30 December 2026, by email to each applicant"
 ],
 [
  "※ 상기 일정은 추후 변경될 수 있습니다.",
  "※ Dates may change."
 ],
 [
  "참가비 납부",
  "Pay the participation fee"
 ],
 [
  "계산서 발행 후 14일 이내",
  "Within 14 days of the tax invoice being issued"
 ],
 [
  "참가 확정",
  "Participation is confirmed"
 ],
 [
  "잡지·진(Zine) 소개서 PDF",
  "Magazine/zine introduction PDF"
 ],
 [
  "《서울잡지전》에서 선보일 잡지나 진을 소개해주세요(필수)",
  "Introduce the magazines or zines you will present at Seoul Magazine Fair (required)."
 ],
 [
  "소개서 내 필수 수록 항목",
  "Must include"
 ],
 [
  "참가자(팀) 소개(1p 이내)",
  "About the participant or team (no more than 1 page)"
 ],
 [
  "판매 예정 잡지·진(Zine) 소개: 제목, 표지 이미지, 콘텐츠 소개, 내지 구성안 등(최소 4p)",
  "The magazines and zines you plan to sell: title, cover image, a description of the contents, planned page layouts and so on (at least 4 pages)"
 ],
 [
  "기타 판매 품목: 잡지·진(Zine) 외 굿즈 등 판매 예정 품목(간략히)",
  "Other items for sale: merchandise and other items besides magazines and zines (briefly)"
 ],
 [
  "※ 본인의 활동 포트폴리오가 아닌, 잡지전에서 판매하실 잡지와 진(Zine)을 중심으로 소개해주세요",
  "※ Please focus on the magazines and zines you will sell at the fair, rather than presenting a general portfolio of your work."
 ],
 [
  "※ 잡지·진(Zine)의 제작이 아직 완료되지 않은 경우, 예상되는 내용의 가안을 제출하셔도 됩니다.",
  "※ If the magazine or zine is not yet finished, you may submit a provisional version showing the planned contents."
 ],
 [
  "※ 선정 이후 발간이 취소되거나 제출한 가안과 실제 발간물의 내용이 현저하게 달라지는 경우, 참가가 취소될 수 있습니다.",
  "※ If publication is cancelled after selection, or the published work differs substantially from the draft submitted, participation may be cancelled."
 ],
 [
  "※ 선정 이후 판매 품목이 현저하게 변경되는 경우, 잡지전 사무국과 협의하셔야 합니다.",
  "※ If the items for sale change substantially after selection, you must consult the fair secretariat."
 ],
 [
  "※ 연합 부스 신청 시에는 하나의 신청서에 두 팀의 정보를 모두 적어주시고, 책 소개서 PDF에도 두 팀의 출간(예정)물을 함께 적어주세요.",
  "※ For a shared booth, put both teams' information on a single application form, and include both teams' publications (or planned publications) in one PDF."
 ],
 [
  "※ 파일명: 서울잡지전_참가팀명.pdf",
  "※ File name: 서울잡지전_teamname.pdf"
 ],
 [
  "※ 100MB 이하의 파일만 첨부 가능",
  "※ Files of up to 100 MB only."
 ],
 [
  "참가 기준",
  "Eligibility"
 ],
 [
  "정기·부정기 간행물 및 무크지 등 발간 주기와 관계없이 신청할 수 있으며, ISSN·ISBN 보유 여부는 고려하지 않습니다.",
  "Periodicals, irregular publications, mooks and the like may apply regardless of publishing frequency. Whether you hold an ISSN or ISBN is not taken into account."
 ],
 [
  "개인 또는 소규모 모임이 제작한 진(Zine)은 지속 발간 여부와 관계없이 신청할 수 있습니다.",
  "Zines made by an individual or a small group may apply whether or not they are published on a continuing basis."
 ],
 [
  "창간 준비 중인 잡지도 신청할 수 있습니다.",
  "Magazines preparing their first issue may apply."
 ],
 [
  "행사 기간 사흘 동안 부스에 상주하면서 독자들을 만나셔야 합니다.",
  "You must staff your booth and meet readers for all three days of the fair."
 ],
 [
  "유의사항",
  "Please note"
 ],
 [
  "두 명(팀)의 연합 부스 신청이 가능합니다.",
  "A shared booth may be applied for by two participants, whether individuals or teams."
 ],
 [
  "행사 기간 사흘 동안 특정일만 선택 참가할 수 없습니다.",
  "You cannot take part on selected days only; participation covers all three days."
 ],
 [
  "참가팀 제공사항",
  "Provided to participants"
 ],
 [
  "테이블 1500 × 750mm (예정) + 의자 2개",
  "One table, 1500 × 750 mm (provisional), with two chairs"
 ],
 [
  "테이블 덮개 1개",
  "One table cover"
 ],
 [
  "참가팀명 표기",
  "Team name signage"
 ],
 [
  "※ 부스 크기 및 형태는 바뀔 수 있습니다. 이 경우 참가 확정과 함께 안내해 드립니다.",
  "※ Booth size and form may change. If so, you will be informed when participation is confirmed."
 ],
 [
  "참가비 납부",
  "Fee"
 ],
 [
  "참가비 363,000원(부가세 포함)",
  "Participation fee: KRW 363,000 (including VAT)"
 ],
 [
  "주최 측에서 세금계산서 및 현금영수증 발행",
  "The organiser (Seoul International Book Fair) issues a tax invoice or a cash receipt."
 ],
 [
  "※ 사업자가 있을 경우 세금계산서 발행되며, 사업자가 없을 경우 대표 핸드폰 번호로 현금 영수증을 일괄 발행합니다.",
  "※ A tax invoice is issued to registered businesses; for those without business registration, a cash receipt is issued to the mobile number given."
 ],
 [
  "안내된 계좌로 입금",
  "Transfer the fee to the account we provide."
 ],
 [
  "비용 납부 시 참가 확정",
  "Participation is confirmed on payment."
 ],
 [
  "참가비 환불",
  "Refunds"
 ],
 [
  "2월 1일(월)까지 참가비를 환불합니다.",
  "The fee is refunded for cancellations up to Monday 1 February 2027."
 ],
 [
  "2월 2일(화) 이후 참가를 취소하는 경우 참가비를 환불하지 않습니다. 신중한 신청 부탁드립니다.",
  "If you cancel on or after Tuesday 2 February, the fee is not refunded. Please apply with care."
 ]
];

function esc(s) { return s.replace(/([\\\/\^\$\.\|\?\*\+\(\)\[\]\{\}~])/g, '\\$1'); }
function toGrep(ko) {
  var parts = ko.split(/\s+/), out = [];
  for (var i = 0; i < parts.length; i++) {
    out.push(esc(parts[i]).replace(/·/g, '\\s*·\\s*').replace(/×/g, '\\s*×\\s*'));
  }
  // 단어 사이: 띄어쓰기·강제 줄바꿈(¬) 허용
  return out.join('[ \\n]+');
}

function run() {
  var doc = app.activeDocument, story = null;
  for (var i = 0; i < doc.stories.length; i++) {
    var c = doc.stories[i].contents;
    if (c.indexOf('How to apply') > -1 && c.indexOf('홈페이지 내 신청 가이드') > -1) { story = doc.stories[i]; break; }
  }
  if (!story) { alert("'How to apply' 스토리를 찾지 못했습니다."); return; }
  var missing = [], done = 0;
  for (var j = 0; j < PAIRS.length; j++) {
    app.findGrepPreferences = NothingEnum.NOTHING;
    app.changeGrepPreferences = NothingEnum.NOTHING;
    app.findGrepPreferences.findWhat = toGrep(PAIRS[j][0]);
    var f = story.findGrep();
    if (f.length) { f[0].contents = PAIRS[j][1]; done++; }
    else missing.push((j + 1) + '. ' + PAIRS[j][0]);
  }
  app.findGrepPreferences = NothingEnum.NOTHING;
  var msg = '영문 교체 완료: ' + done + ' / ' + PAIRS.length;
  if (missing.length) msg += '\n\n찾지 못한 구절:\n' + missing.join('\n');
  alert(msg);
}
app.doScript(run, ScriptLanguage.JAVASCRIPT, undefined, UndoModes.ENTIRE_SCRIPT, '영문 가이드 적용');
