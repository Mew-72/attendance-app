import svgPaths from "./svg-aynlgnam6x";
import imgBackground from "figma:asset/f16e8b33f636a2b567258a7b53a961b76d3b0a80.png";

function Container2() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[13px] tracking-[0.65px] uppercase w-[122px]">
        <p className="leading-[19.5px] whitespace-pre-wrap">Monday, Oct 24</p>
      </div>
    </div>
  );
}

function Heading() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Heading 1">
      <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#0f172a] text-[24px] tracking-[-0.6px] w-full">
        <p className="leading-[32px] whitespace-pre-wrap">Good morning, Mayank</p>
      </div>
    </div>
  );
}

function Heading1Margin() {
  return (
    <div className="content-stretch flex flex-col items-start pt-[2px] relative shrink-0 w-full" data-name="Heading 1:margin">
      <Heading />
    </div>
  );
}

function Container1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <Container2 />
      <Heading1Margin />
    </div>
  );
}

function Container4() {
  return (
    <div className="h-[18.333px] relative shrink-0 w-[14.667px]" data-name="Container">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14.6667 18.3333">
        <g id="Container">
          <path d={svgPaths.p3d94d580} fill="var(--fill-0, #64748B)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Button() {
  return (
    <div className="bg-white content-stretch flex items-center justify-center p-px relative rounded-[9999px] shrink-0 size-[44px]" data-name="Button">
      <div aria-hidden="true" className="absolute border border-[#f1f5f9] border-solid inset-0 pointer-events-none rounded-[9999px] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)]" />
      <Container4 />
    </div>
  );
}

function Background() {
  return (
    <div className="relative rounded-[9999px] shrink-0 size-[44px]" data-name="Background">
      <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-[9999px]">
        <img alt="" className="absolute left-0 max-w-none size-full top-0" src={imgBackground} />
      </div>
      <div className="-translate-y-1/2 absolute bg-[rgba(255,255,255,0)] left-0 rounded-[9999px] shadow-[0px_0px_0px_2px_white,0px_4px_6px_-1px_rgba(0,0,0,0.1),0px_2px_4px_-2px_rgba(0,0,0,0.1)] size-[44px] top-1/2" data-name="Overlay+Shadow" />
    </div>
  );
}

function Container3() {
  return (
    <div className="content-stretch flex gap-[12px] items-center relative shrink-0" data-name="Container">
      <Button />
      <Background />
    </div>
  );
}

function Header() {
  return (
    <div className="relative shrink-0 w-full" data-name="Header">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between pb-[24px] pt-[39px] px-[24px] relative w-full">
          <Container1 />
          <Container3 />
        </div>
      </div>
    </div>
  );
}

function Container8() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold h-[17px] justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[11px] tracking-[1.1px] uppercase w-[86.89px]">
        <p className="leading-[16.5px] whitespace-pre-wrap">Attendance</p>
      </div>
    </div>
  );
}

function Heading1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Heading 2">
      <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold h-[48px] justify-center leading-[0] not-italic relative shrink-0 text-[#0f172a] text-[48px] tracking-[-1.2px] w-[107.64px]">
        <p className="leading-[48px] whitespace-pre-wrap">88%</p>
      </div>
    </div>
  );
}

function Container7() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0" data-name="Container">
      <Container8 />
      <Heading1 />
    </div>
  );
}

function Container9() {
  return (
    <div className="relative shrink-0 size-[18px]" data-name="Container">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
        <g id="Container">
          <path d={svgPaths.p1b2fa180} fill="var(--fill-0, #3B82F6)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Background1() {
  return (
    <div className="bg-[#eff6ff] content-stretch flex items-center justify-center relative rounded-[28px] shrink-0 size-[48px]" data-name="Background">
      <Container9 />
    </div>
  );
}

function Container6() {
  return (
    <div className="relative shrink-0 w-[292px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start justify-between relative w-full">
        <Container7 />
        <Background1 />
      </div>
    </div>
  );
}

function Container10() {
  return (
    <div className="h-[7px] relative shrink-0 w-[11.667px]" data-name="Container">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11.6667 7">
        <g id="Container">
          <path d={svgPaths.pde19380} fill="var(--fill-0, #059669)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Container11() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold h-[18px] justify-center leading-[0] not-italic relative shrink-0 text-[#059669] text-[12px] tracking-[0.3px] w-[86.36px]">
        <p className="leading-[18px] whitespace-pre-wrap">+2% progress</p>
      </div>
    </div>
  );
}

function Background2() {
  return (
    <div className="bg-[#ecfdf5] relative rounded-[9999px] shrink-0" data-name="Background">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[6px] items-center px-[12px] py-[4px] relative">
        <Container10 />
        <Container11 />
      </div>
    </div>
  );
}

function BackgroundBorderShadow() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col h-[176px] items-start justify-between left-0 p-[25px] right-0 rounded-[36px] top-0" data-name="Background+Border+Shadow">
      <div aria-hidden="true" className="absolute border border-[#f1f5f9] border-solid inset-0 pointer-events-none rounded-[36px] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)]" />
      <Container6 />
      <Background2 />
    </div>
  );
}

function Container13() {
  return (
    <div className="h-[15.833px] relative shrink-0 w-[18.333px]" data-name="Container">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18.3333 15.8333">
        <g id="Container">
          <path d={svgPaths.p1de06280} fill="var(--fill-0, #F97316)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Background3() {
  return (
    <div className="bg-[#fff7ed] content-stretch flex items-center justify-center relative rounded-[20px] shrink-0 size-[40px]" data-name="Background">
      <Container13 />
    </div>
  );
}

function Container14() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[11px] tracking-[1.1px] uppercase w-full">
        <p className="leading-[16.5px] whitespace-pre-wrap">At Risk</p>
      </div>
    </div>
  );
}

function Container12() {
  return (
    <div className="relative shrink-0 w-[121px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[16px] items-start relative w-full">
        <Background3 />
        <Container14 />
      </div>
    </div>
  );
}

function Container17() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold h-[21px] justify-center leading-[0] not-italic relative shrink-0 text-[#334155] text-[14px] w-[52.81px]">
        <p className="leading-[21px] whitespace-pre-wrap">Physics</p>
      </div>
    </div>
  );
}

function Container16() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full" data-name="Container">
      <div className="bg-[#f97316] rounded-[9999px] shadow-[0px_0px_8px_0px_rgba(249,115,22,0.4)] shrink-0 size-[6px]" data-name="Background+Shadow" />
      <Container17 />
    </div>
  );
}

function Container19() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold h-[21px] justify-center leading-[0] not-italic relative shrink-0 text-[#334155] text-[14px] w-[70.09px]">
        <p className="leading-[21px] whitespace-pre-wrap">Chemistry</p>
      </div>
    </div>
  );
}

function Container18() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full" data-name="Container">
      <div className="bg-[#f97316] rounded-[9999px] shadow-[0px_0px_8px_0px_rgba(249,115,22,0.4)] shrink-0 size-[6px]" data-name="Background+Shadow" />
      <Container19 />
    </div>
  );
}

function Container15() {
  return (
    <div className="relative shrink-0 w-[121px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[10px] items-start relative w-full">
        <Container16 />
        <Container18 />
      </div>
    </div>
  );
}

function BackgroundBorderShadow1() {
  return (
    <div className="absolute aspect-square bg-white content-stretch flex flex-col items-start justify-between left-0 p-[21px] right-[179px] rounded-[36px] top-[192px]" data-name="Background+Border+Shadow">
      <div aria-hidden="true" className="absolute border border-[#f1f5f9] border-solid inset-0 pointer-events-none rounded-[36px] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)]" />
      <Container12 />
      <Container15 />
    </div>
  );
}

function Container21() {
  return (
    <div className="relative shrink-0 size-[17.083px]" data-name="Container">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17.0833 17.0833">
        <g id="Container">
          <path d={svgPaths.p2846d180} fill="var(--fill-0, #60A5FA)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Background4() {
  return (
    <div className="bg-[#eff6ff] content-stretch flex items-center justify-center relative rounded-[20px] shrink-0 size-[40px]" data-name="Background">
      <Container21 />
    </div>
  );
}

function Container22() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[11px] tracking-[1.1px] uppercase w-full">
        <p className="leading-[16.5px] whitespace-pre-wrap">Goal</p>
      </div>
    </div>
  );
}

function Container20() {
  return (
    <div className="relative shrink-0 w-[121px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[16px] items-start relative w-full">
        <Background4 />
        <Container22 />
      </div>
    </div>
  );
}

function Paragraph() {
  return (
    <div className="content-stretch flex gap-[4px] items-baseline leading-[0] not-italic relative shrink-0 w-full" data-name="Paragraph">
      <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold h-[32px] justify-center relative shrink-0 text-[#0f172a] text-[24px] w-[53.03px]">
        <p className="leading-[32px] whitespace-pre-wrap">75%</p>
      </div>
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium h-[15px] justify-center relative shrink-0 text-[#94a3b8] text-[10px] w-[28.28px]">
        <p className="leading-[15px] whitespace-pre-wrap">target</p>
      </div>
    </div>
  );
}

function Background5() {
  return (
    <div className="bg-[#f1f5f9] h-[10px] overflow-clip relative rounded-[9999px] shrink-0 w-full" data-name="Background">
      <div className="absolute bg-[#60a5fa] bottom-0 left-0 right-1/4 rounded-[9999px] top-0" data-name="Background" />
    </div>
  );
}

function Container23() {
  return (
    <div className="relative shrink-0 w-[121px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[12px] items-start relative w-full">
        <Paragraph />
        <Background5 />
      </div>
    </div>
  );
}

function BackgroundBorderShadow2() {
  return (
    <div className="absolute aspect-square bg-white content-stretch flex flex-col items-start justify-between left-[179px] p-[21px] right-0 rounded-[36px] top-[192px]" data-name="Background+Border+Shadow">
      <div aria-hidden="true" className="absolute border border-[#f1f5f9] border-solid inset-0 pointer-events-none rounded-[36px] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)]" />
      <Container20 />
      <Container23 />
    </div>
  );
}

function Container5() {
  return (
    <div className="h-[360.5px] relative shrink-0 w-full" data-name="Container">
      <BackgroundBorderShadow />
      <BackgroundBorderShadow1 />
      <BackgroundBorderShadow2 />
    </div>
  );
}

function Heading2() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Heading 3">
      <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold h-[28px] justify-center leading-[0] not-italic relative shrink-0 text-[#0f172a] text-[18px] w-[148.73px]">
        <p className="leading-[28px] whitespace-pre-wrap">Recent Activities</p>
      </div>
    </div>
  );
}

function Button1() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center relative shrink-0" data-name="Button">
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[#47a7eb] text-[13px] text-center w-[48.81px]">
        <p className="leading-[19.5px] whitespace-pre-wrap">View all</p>
      </div>
    </div>
  );
}

function Container25() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-name="Container">
      <Heading2 />
      <Button1 />
    </div>
  );
}

function Container26() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="Container">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Container">
          <path d={svgPaths.p7b061c0} fill="var(--fill-0, #10B981)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Background6() {
  return (
    <div className="bg-[#ecfdf5] content-stretch flex items-center justify-center relative rounded-[20px] shrink-0 size-[48px]" data-name="Background">
      <Container26 />
    </div>
  );
}

function Margin() {
  return (
    <div className="h-[48px] relative shrink-0 w-[64px]" data-name="Margin">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pr-[16px] relative size-full">
        <Background6 />
      </div>
    </div>
  );
}

function Container28() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#0f172a] text-[14px] w-full">
        <p className="leading-[21px] whitespace-pre-wrap">Biology Attendance</p>
      </div>
    </div>
  );
}

function Container29() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[12px] w-full">
        <p className="leading-[18px] whitespace-pre-wrap">Today, 09:00 AM</p>
      </div>
    </div>
  );
}

function Container27() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative w-full">
        <Container28 />
        <Container29 />
      </div>
    </div>
  );
}

function Container30() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold h-[17px] justify-center leading-[0] not-italic relative shrink-0 text-[#059669] text-[11px] tracking-[-0.275px] uppercase w-[48.73px]">
        <p className="leading-[16.5px] whitespace-pre-wrap">Present</p>
      </div>
    </div>
  );
}

function Background7() {
  return (
    <div className="bg-[#ecfdf5] relative rounded-[8px] shrink-0" data-name="Background">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center px-[12px] py-[4px] relative">
        <Container30 />
      </div>
    </div>
  );
}

function BackgroundBorderShadow3() {
  return (
    <div className="bg-white relative rounded-[28px] shrink-0 w-full" data-name="Background+Border+Shadow">
      <div aria-hidden="true" className="absolute border border-[#f1f5f9] border-solid inset-0 pointer-events-none rounded-[28px] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)]" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center p-[17px] relative w-full">
          <Margin />
          <Container27 />
          <Background7 />
        </div>
      </div>
    </div>
  );
}

function Container24() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start pt-[24px] relative shrink-0 w-full" data-name="Container">
      <Container25 />
      <BackgroundBorderShadow3 />
    </div>
  );
}

function Main() {
  return (
    <div className="relative shrink-0 w-full" data-name="Main">
      <div className="content-stretch flex flex-col gap-[16px] items-start pb-[144px] px-[24px] relative w-full">
        <Container5 />
        <Container24 />
      </div>
    </div>
  );
}

function Container() {
  return (
    <div className="content-stretch flex flex-col items-start max-w-[448px] min-h-[884px] overflow-x-clip overflow-y-auto pb-[96px] relative shrink-0 w-full" data-name="Container">
      <Header />
      <Main />
    </div>
  );
}

function Container32() {
  return (
    <div className="h-[19.5px] relative shrink-0 w-[17.333px]" data-name="Container">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17.3333 19.5">
        <g id="Container">
          <path d={svgPaths.p3321eb00} fill="var(--fill-0, #47A7EB)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Container33() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold h-[15px] justify-center leading-[0] not-italic relative shrink-0 text-[#47a7eb] text-[10px] tracking-[0.5px] uppercase w-[32.58px]">
        <p className="leading-[15px] whitespace-pre-wrap">Home</p>
      </div>
    </div>
  );
}

function Link() {
  return (
    <div className="content-stretch flex flex-col gap-[6px] items-center relative shrink-0" data-name="Link">
      <Container32 />
      <Container33 />
    </div>
  );
}

function Container34() {
  return (
    <div className="h-[15.167px] relative shrink-0 w-[17.333px]" data-name="Container">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17.3333 15.1667">
        <g id="Container">
          <path d={svgPaths.p24673e80} fill="var(--fill-0, #94A3B8)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Container35() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold h-[15px] justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[10px] tracking-[0.5px] uppercase w-[56.99px]">
        <p className="leading-[15px] whitespace-pre-wrap">Subjects</p>
      </div>
    </div>
  );
}

function Link1() {
  return (
    <div className="content-stretch flex flex-col gap-[6px] items-center relative shrink-0" data-name="Link">
      <Container34 />
      <Container35 />
    </div>
  );
}

function Container36() {
  return (
    <div className="h-[21.667px] relative shrink-0 w-[19.5px]" data-name="Container">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19.5 21.6667">
        <g id="Container">
          <path d={svgPaths.p34e9580} fill="var(--fill-0, #94A3B8)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Container37() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold h-[15px] justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[10px] tracking-[0.5px] uppercase w-[37.36px]">
        <p className="leading-[15px] whitespace-pre-wrap">Today</p>
      </div>
    </div>
  );
}

function Link2() {
  return (
    <div className="content-stretch flex flex-col gap-[6px] items-center relative shrink-0" data-name="Link">
      <Container36 />
      <Container37 />
    </div>
  );
}

function Container38() {
  return (
    <div className="h-[21.667px] relative shrink-0 w-[21.775px]" data-name="Container">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 21.775 21.6667">
        <g id="Container">
          <path d={svgPaths.p3f828300} fill="var(--fill-0, #94A3B8)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Container39() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold h-[15px] justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[10px] tracking-[0.5px] uppercase w-[54.47px]">
        <p className="leading-[15px] whitespace-pre-wrap">Settings</p>
      </div>
    </div>
  );
}

function Link3() {
  return (
    <div className="content-stretch flex flex-col gap-[6px] items-center relative shrink-0" data-name="Link">
      <Container38 />
      <Container39 />
    </div>
  );
}

function Container31() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-between relative w-full">
        <Link />
        <Link1 />
        <Link2 />
        <Link3 />
      </div>
    </div>
  );
}

function Nav() {
  return (
    <div className="absolute backdrop-blur-[12px] bg-[rgba(255,255,255,0.9)] bottom-[-0.5px] content-stretch flex flex-col items-start left-0 max-w-[448px] pb-[32px] pt-[17px] px-[32px] right-0" data-name="Nav">
      <div aria-hidden="true" className="absolute border-[#f1f5f9] border-solid border-t inset-0 pointer-events-none" />
      <Container31 />
    </div>
  );
}

export default function BentoDashboardV3Grid() {
  return (
    <div className="bg-[#f8f9fa] content-stretch flex flex-col items-start relative size-full" data-name="Bento Dashboard V3 (Grid)">
      <Container />
      <Nav />
    </div>
  );
}