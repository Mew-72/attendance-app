import svgPaths from "./svg-9mb27ppe4z";
import imgBackground from "figma:asset/f16e8b33f636a2b567258a7b53a961b76d3b0a80.png";

function Container2() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[#6b7280] text-[14px] tracking-[0.35px] uppercase w-[147.25px]">
        <p className="leading-[20px] whitespace-pre-wrap">Wednesday, Sep 14</p>
      </div>
    </div>
  );
}

function Heading() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Heading 1">
      <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold h-[36px] justify-center leading-[0] not-italic relative shrink-0 text-[#111827] text-[30px] tracking-[-0.75px] w-[86.2px]">
        <p className="leading-[36px] whitespace-pre-wrap">Today</p>
      </div>
    </div>
  );
}

function Container1() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0" data-name="Container">
      <Container2 />
      <Heading />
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

function Container() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-name="Container">
      <Container1 />
      <Background />
    </div>
  );
}

function Container3() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[#9ca3af] text-[12px] w-[10.95px]">
        <p className="leading-[16px] whitespace-pre-wrap">M</p>
      </div>
    </div>
  );
}

function Container4() {
  return (
    <div className="content-stretch flex items-center justify-center pb-[10.5px] pt-[9.5px] relative rounded-[9999px] shrink-0 size-[40px]" data-name="Container">
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[#4b5563] text-[14px] text-center w-[14.66px]">
        <p className="leading-[20px] whitespace-pre-wrap">12</p>
      </div>
    </div>
  );
}

function DayItemMon() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-center relative shrink-0" data-name="Day Item: Mon 12">
      <Container3 />
      <Container4 />
    </div>
  );
}

function Container5() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[#9ca3af] text-[12px] w-[7.84px]">
        <p className="leading-[16px] whitespace-pre-wrap">T</p>
      </div>
    </div>
  );
}

function Container6() {
  return (
    <div className="content-stretch flex items-center justify-center pb-[10.5px] pt-[9.5px] relative rounded-[9999px] shrink-0 size-[40px]" data-name="Container">
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[#4b5563] text-[14px] text-center w-[14.83px]">
        <p className="leading-[20px] whitespace-pre-wrap">13</p>
      </div>
    </div>
  );
}

function DayItemTue() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-center relative shrink-0" data-name="Day Item: Tue 13">
      <Container5 />
      <Container6 />
    </div>
  );
}

function Container7() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[#308ce8] text-[12px] w-[12.45px]">
        <p className="leading-[16px] whitespace-pre-wrap">W</p>
      </div>
    </div>
  );
}

function Background1() {
  return (
    <div className="bg-[#308ce8] content-stretch flex items-center justify-center pb-[10.5px] pt-[9.5px] relative rounded-[9999px] shrink-0 size-[40px]" data-name="Background">
      <div className="-translate-x-1/2 absolute bg-[rgba(255,255,255,0)] left-1/2 rounded-[9999px] shadow-[0px_4px_6px_-1px_rgba(48,140,232,0.3),0px_2px_4px_-2px_rgba(48,140,232,0.3)] size-[40px] top-0" data-name="Overlay+Shadow" />
      <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-center text-white w-[15.52px]">
        <p className="leading-[20px] whitespace-pre-wrap">14</p>
      </div>
    </div>
  );
}

function DayItemWed14Active() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-center relative shrink-0" data-name="Day Item: Wed 14 (Active)">
      <Container7 />
      <Background1 />
    </div>
  );
}

function Container8() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[#9ca3af] text-[12px] w-[7.84px]">
        <p className="leading-[16px] whitespace-pre-wrap">T</p>
      </div>
    </div>
  );
}

function Container9() {
  return (
    <div className="content-stretch flex items-center justify-center pb-[10.5px] pt-[9.5px] relative rounded-[9999px] shrink-0 size-[40px]" data-name="Container">
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[#4b5563] text-[14px] text-center w-[14.5px]">
        <p className="leading-[20px] whitespace-pre-wrap">15</p>
      </div>
    </div>
  );
}

function DayItemThu() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-center relative shrink-0" data-name="Day Item: Thu 15">
      <Container8 />
      <Container9 />
    </div>
  );
}

function Container10() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[#9ca3af] text-[12px] w-[7.08px]">
        <p className="leading-[16px] whitespace-pre-wrap">F</p>
      </div>
    </div>
  );
}

function Container11() {
  return (
    <div className="content-stretch flex items-center justify-center pb-[10.5px] pt-[9.5px] relative rounded-[9999px] shrink-0 size-[40px]" data-name="Container">
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[#4b5563] text-[14px] text-center w-[14.88px]">
        <p className="leading-[20px] whitespace-pre-wrap">16</p>
      </div>
    </div>
  );
}

function DayItemFri() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-center relative shrink-0" data-name="Day Item: Fri 16">
      <Container10 />
      <Container11 />
    </div>
  );
}

function Container12() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[#9ca3af] text-[12px] w-[7.77px]">
        <p className="leading-[16px] whitespace-pre-wrap">S</p>
      </div>
    </div>
  );
}

function Container13() {
  return (
    <div className="relative shrink-0 size-[40px]" data-name="Container">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
        <g id="Container">
          <path d={svgPaths.p3227100} fill="var(--fill-0, #4B5563)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function DayItemSat() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-center relative shrink-0" data-name="Day Item: Sat 17">
      <Container12 />
      <Container13 />
    </div>
  );
}

function Container14() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[#9ca3af] text-[12px] w-[7.77px]">
        <p className="leading-[16px] whitespace-pre-wrap">S</p>
      </div>
    </div>
  );
}

function Container15() {
  return (
    <div className="content-stretch flex items-center justify-center pb-[10.5px] pt-[9.5px] relative rounded-[9999px] shrink-0 size-[40px]" data-name="Container">
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[#4b5563] text-[14px] text-center w-[14.89px]">
        <p className="leading-[20px] whitespace-pre-wrap">18</p>
      </div>
    </div>
  );
}

function DayItemSun() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-center relative shrink-0" data-name="Day Item: Sun 18">
      <Container14 />
      <Container15 />
    </div>
  );
}

function DatePicker() {
  return (
    <div className="relative shrink-0 w-full" data-name="Date Picker">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between pr-[0.03px] relative w-full">
          <DayItemMon />
          <DayItemTue />
          <DayItemWed14Active />
          <DayItemThu />
          <DayItemFri />
          <DayItemSat />
          <DayItemSun />
        </div>
      </div>
    </div>
  );
}

function HeaderSection() {
  return (
    <div className="bg-white relative shrink-0 w-full z-[3]" data-name="Header Section">
      <div className="content-stretch flex flex-col gap-[24px] items-start pb-[16px] pt-[48px] px-[24px] relative w-full">
        <Container />
        <DatePicker />
      </div>
    </div>
  );
}

function Container17() {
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

function Container18() {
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
      <Container17 />
      <Container18 />
    </div>
  );
}

function Container19() {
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

function Container20() {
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
      <Container19 />
      <Container20 />
    </div>
  );
}

function Container21() {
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

function Container22() {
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
      <Container21 />
      <Container22 />
    </div>
  );
}

function Container23() {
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

function Container24() {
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
      <Container23 />
      <Container24 />
    </div>
  );
}

function Container16() {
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
    <div className="absolute backdrop-blur-[12px] bg-[rgba(255,255,255,0.9)] bottom-0 content-stretch flex flex-col items-start left-0 max-w-[448px] pb-[32px] pt-[17px] px-[32px] w-[390px] z-[2]" data-name="Nav">
      <div aria-hidden="true" className="absolute border-[#f1f5f9] border-solid border-t inset-0 pointer-events-none" />
      <Container16 />
    </div>
  );
}

function Container26() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[#111827] text-[14px] w-[41.13px]">
        <p className="leading-[20px] whitespace-pre-wrap">09:00</p>
      </div>
    </div>
  );
}

function Container27() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[#9ca3af] text-[12px] w-[19.13px]">
        <p className="leading-[16px] whitespace-pre-wrap">AM</p>
      </div>
    </div>
  );
}

function Margin() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start justify-center min-h-px min-w-px pt-[8px] relative w-[2px]" data-name="Margin">
      <div className="bg-[#e5e7eb] flex-[1_0_0] min-h-px min-w-px rounded-[9999px] w-[2px]" data-name="Vertical Divider" />
    </div>
  );
}

function Container25() {
  return (
    <div className="content-stretch flex flex-col items-center min-w-[60px] pl-[9.44px] pr-[9.43px] pt-[8px] relative self-stretch shrink-0" data-name="Container">
      <Container26 />
      <Container27 />
      <Margin />
    </div>
  );
}

function Heading1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Heading 3">
      <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold h-[23px] justify-center leading-[0] not-italic relative shrink-0 text-[#111827] text-[18px] w-[114.81px]">
        <p className="leading-[22.5px] whitespace-pre-wrap">Mathematics</p>
      </div>
    </div>
  );
}

function Container31() {
  return (
    <div className="h-[13.333px] relative shrink-0 w-[10.667px]" data-name="Container">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10.6667 13.3333">
        <g id="Container">
          <path d={svgPaths.p3d09b280} fill="var(--fill-0, #6B7280)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Container32() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[#6b7280] text-[14px] w-[67.81px]">
        <p className="leading-[20px] whitespace-pre-wrap">Room 302</p>
      </div>
    </div>
  );
}

function Container30() {
  return (
    <div className="content-stretch flex gap-[6px] items-center relative shrink-0 w-full" data-name="Container">
      <Container31 />
      <Container32 />
    </div>
  );
}

function Container29() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[4px] items-start left-0 top-[-1px]" data-name="Container">
      <Heading1 />
      <Container30 />
    </div>
  );
}

function Container33() {
  return (
    <div className="h-[16px] relative shrink-0 w-[12px]" data-name="Container">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 16">
        <g id="Container">
          <path d={svgPaths.p3a4b4500} fill="var(--fill-0, #F97316)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Background2() {
  return (
    <div className="absolute bg-[#ffedd5] content-stretch flex items-center justify-center left-[200px] rounded-[9999px] size-[40px] top-0" data-name="Background">
      <Container33 />
    </div>
  );
}

function Container28() {
  return (
    <div className="h-[46.5px] relative shrink-0 w-[240px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Container29 />
        <Background2 />
      </div>
    </div>
  );
}

function Container35() {
  return (
    <div className="relative shrink-0 size-[13.333px]" data-name="Container">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.3333 13.3333">
        <g id="Container">
          <path d={svgPaths.p8e10ae0} fill="var(--fill-0, #9CA3AF)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Container36() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[#9ca3af] text-[12px] w-[100.69px]">
        <p className="leading-[16px] whitespace-pre-wrap">09:00 - 10:30 AM</p>
      </div>
    </div>
  );
}

function Container34() {
  return (
    <div className="relative shrink-0 w-[240px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[4px] items-center relative w-full">
        <Container35 />
        <Container36 />
      </div>
    </div>
  );
}

function Container38() {
  return (
    <div className="relative shrink-0 size-[15px]" data-name="Container">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15 15">
        <g id="Container">
          <path d={svgPaths.p1041200} fill="var(--fill-0, #059669)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Button() {
  return (
    <div className="bg-[#ecfdf5] content-stretch flex flex-[1_0_0] gap-[8px] h-[40px] items-center justify-center min-h-px min-w-px pb-[10.5px] pt-[9.5px] relative rounded-[9999px]" data-name="Button">
      <Container38 />
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[#059669] text-[14px] text-center w-[52.05px]">
        <p className="leading-[20px] whitespace-pre-wrap">Present</p>
      </div>
    </div>
  );
}

function Container39() {
  return (
    <div className="relative shrink-0 size-[15px]" data-name="Container">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15 15">
        <g id="Container">
          <path d={svgPaths.p1aff8180} fill="var(--fill-0, #6B7280)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Button1() {
  return (
    <div className="bg-[#f9fafb] content-stretch flex flex-[1_0_0] gap-[8px] h-[40px] items-center justify-center min-h-px min-w-px pb-[10.5px] pt-[9.5px] relative rounded-[9999px]" data-name="Button">
      <Container39 />
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[#6b7280] text-[14px] text-center w-[48.41px]">
        <p className="leading-[20px] whitespace-pre-wrap">Absent</p>
      </div>
    </div>
  );
}

function Container37() {
  return (
    <div className="relative shrink-0 w-[240px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[12px] items-start justify-center pt-[4px] relative w-full">
        <Button />
        <Button1 />
      </div>
    </div>
  );
}

function BackgroundBorderShadow() {
  return (
    <div className="bg-white flex-[1_0_0] min-h-px min-w-px relative rounded-[16px] self-stretch" data-name="Background+Border+Shadow">
      <div aria-hidden="true" className="absolute border border-[#f3f4f6] border-solid inset-0 pointer-events-none rounded-[16px] shadow-[0px_2px_10px_0px_rgba(0,0,0,0.03)]" />
      <div className="content-stretch flex flex-col gap-[12px] items-start p-[21px] relative size-full">
        <Container28 />
        <Container34 />
        <Container37 />
      </div>
    </div>
  );
}

function TimelineItem() {
  return (
    <div className="content-stretch flex gap-[16px] items-start relative shrink-0 w-full" data-name="Timeline Item 1">
      <Container25 />
      <BackgroundBorderShadow />
    </div>
  );
}

function Container41() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[#111827] text-[14px] w-[34.78px]">
        <p className="leading-[20px] whitespace-pre-wrap">11:00</p>
      </div>
    </div>
  );
}

function Container42() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[#9ca3af] text-[12px] w-[19.13px]">
        <p className="leading-[16px] whitespace-pre-wrap">AM</p>
      </div>
    </div>
  );
}

function Margin1() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start justify-center min-h-px min-w-px pt-[8px] relative w-[2px]" data-name="Margin">
      <div className="bg-[#e5e7eb] flex-[1_0_0] min-h-px min-w-px rounded-[9999px] w-[2px]" data-name="Vertical Divider" />
    </div>
  );
}

function Container40() {
  return (
    <div className="content-stretch flex flex-col items-center min-w-[60px] pt-[8px] px-[12.61px] relative self-stretch shrink-0" data-name="Container">
      <Container41 />
      <Container42 />
      <Margin1 />
    </div>
  );
}

function Heading2() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Heading 3">
      <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold h-[23px] justify-center leading-[0] not-italic relative shrink-0 text-[#111827] text-[18px] w-[118.75px]">
        <p className="leading-[22.5px] whitespace-pre-wrap">History of Art</p>
      </div>
    </div>
  );
}

function Container46() {
  return (
    <div className="h-[13.333px] relative shrink-0 w-[10.667px]" data-name="Container">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10.6667 13.3333">
        <g id="Container">
          <path d={svgPaths.p3d09b280} fill="var(--fill-0, #6B7280)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Container47() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[#6b7280] text-[14px] w-[38.16px]">
        <p className="leading-[20px] whitespace-pre-wrap">Hall B</p>
      </div>
    </div>
  );
}

function Container45() {
  return (
    <div className="content-stretch flex gap-[6px] items-center relative shrink-0 w-full" data-name="Container">
      <Container46 />
      <Container47 />
    </div>
  );
}

function Container44() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[4px] items-start left-0 top-[-1px]" data-name="Container">
      <Heading2 />
      <Container45 />
    </div>
  );
}

function Container48() {
  return (
    <div className="h-[16px] relative shrink-0 w-[19.5px]" data-name="Container">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19.5 16">
        <g id="Container">
          <path d={svgPaths.p29002e00} fill="var(--fill-0, #A855F7)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Background3() {
  return (
    <div className="absolute bg-[#f3e8ff] content-stretch flex items-center justify-center left-[200px] rounded-[9999px] size-[40px] top-0" data-name="Background">
      <Container48 />
    </div>
  );
}

function Container43() {
  return (
    <div className="h-[46.5px] relative shrink-0 w-[240px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Container44 />
        <Background3 />
      </div>
    </div>
  );
}

function Container50() {
  return (
    <div className="relative shrink-0 size-[13.333px]" data-name="Container">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.3333 13.3333">
        <g id="Container">
          <path d={svgPaths.p8e10ae0} fill="var(--fill-0, #9CA3AF)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Container51() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[#9ca3af] text-[12px] w-[116.84px]">
        <p className="leading-[16px] whitespace-pre-wrap">11:00 AM - 12:30 PM</p>
      </div>
    </div>
  );
}

function Container49() {
  return (
    <div className="relative shrink-0 w-[240px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[4px] items-center pb-[4px] relative w-full">
        <Container50 />
        <Container51 />
      </div>
    </div>
  );
}

function Container52() {
  return (
    <div className="relative shrink-0 size-[16.667px]" data-name="Container">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.6667 16.6667">
        <g id="Container">
          <path d={svgPaths.p6e98980} fill="var(--fill-0, #059669)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Container53() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative">
        <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[#047857] text-[14px] w-[106.97px]">
          <p className="leading-[20px] whitespace-pre-wrap">Marked Present</p>
        </div>
      </div>
    </div>
  );
}

function MarkedStateExample() {
  return (
    <div className="bg-[rgba(236,253,245,0.5)] relative rounded-[12px] shrink-0 w-[240px]" data-name="Marked State Example">
      <div aria-hidden="true" className="absolute border border-[#d1fae5] border-solid inset-0 pointer-events-none rounded-[12px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[8px] items-center justify-center p-[9px] relative w-full">
        <Container52 />
        <Container53 />
      </div>
    </div>
  );
}

function BackgroundBorderShadow1() {
  return (
    <div className="bg-white flex-[1_0_0] min-h-px min-w-px relative rounded-[16px] self-stretch" data-name="Background+Border+Shadow">
      <div aria-hidden="true" className="absolute border border-[#f3f4f6] border-solid inset-0 pointer-events-none rounded-[16px] shadow-[0px_2px_10px_0px_rgba(0,0,0,0.03)]" />
      <div className="content-stretch flex flex-col gap-[12px] items-start p-[21px] relative size-full">
        <Container43 />
        <Container49 />
        <MarkedStateExample />
      </div>
    </div>
  );
}

function TimelineItem1() {
  return (
    <div className="content-stretch flex gap-[16px] items-start relative shrink-0 w-full" data-name="Timeline Item 2">
      <Container40 />
      <BackgroundBorderShadow1 />
    </div>
  );
}

function Container55() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[#111827] text-[14px] w-[40.91px]">
        <p className="leading-[20px] whitespace-pre-wrap">02:00</p>
      </div>
    </div>
  );
}

function Container56() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[#9ca3af] text-[12px] w-[18.52px]">
        <p className="leading-[16px] whitespace-pre-wrap">PM</p>
      </div>
    </div>
  );
}

function Margin2() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start justify-center min-h-px min-w-px pt-[8px] relative w-[2px]" data-name="Margin">
      <div className="flex-[1_0_0] min-h-px min-w-px rounded-[9999px] w-[2px]" data-name="Vertical Divider" style={{ backgroundImage: "linear-gradient(rgb(229, 231, 235) 0%, rgba(229, 231, 235, 0) 100%), linear-gradient(90deg, rgb(229, 231, 235) 0%, rgb(229, 231, 235) 100%)" }} />
    </div>
  );
}

function Container54() {
  return (
    <div className="content-stretch flex flex-col items-center min-w-[60px] pl-[9.55px] pr-[9.54px] pt-[8px] relative self-stretch shrink-0" data-name="Container">
      <Container55 />
      <Container56 />
      <Margin2 />
    </div>
  );
}

function Heading3() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Heading 3">
      <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold h-[23px] justify-center leading-[0] not-italic relative shrink-0 text-[#111827] text-[18px] w-[162.56px]">
        <p className="leading-[22.5px] whitespace-pre-wrap">Computer Science</p>
      </div>
    </div>
  );
}

function Container60() {
  return (
    <div className="h-[13.333px] relative shrink-0 w-[10.667px]" data-name="Container">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10.6667 13.3333">
        <g id="Container">
          <path d={svgPaths.p3d09b280} fill="var(--fill-0, #6B7280)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Container61() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[#6b7280] text-[14px] w-[37.34px]">
        <p className="leading-[20px] whitespace-pre-wrap">Lab 4</p>
      </div>
    </div>
  );
}

function Container59() {
  return (
    <div className="content-stretch flex gap-[6px] items-center relative shrink-0 w-full" data-name="Container">
      <Container60 />
      <Container61 />
    </div>
  );
}

function Container58() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[4px] items-start left-0 top-[-1px]" data-name="Container">
      <Heading3 />
      <Container59 />
    </div>
  );
}

function Container62() {
  return (
    <div className="h-[16px] relative shrink-0 w-[20px]" data-name="Container">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 16">
        <g id="Container">
          <path d={svgPaths.p18c14180} fill="var(--fill-0, #3B82F6)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Background4() {
  return (
    <div className="absolute bg-[#dbeafe] content-stretch flex items-center justify-center left-[200px] rounded-[9999px] size-[40px] top-0" data-name="Background">
      <Container62 />
    </div>
  );
}

function Container57() {
  return (
    <div className="h-[46.5px] relative shrink-0 w-[240px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Container58 />
        <Background4 />
      </div>
    </div>
  );
}

function Container64() {
  return (
    <div className="relative shrink-0 size-[13.333px]" data-name="Container">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.3333 13.3333">
        <g id="Container">
          <path d={svgPaths.p8e10ae0} fill="var(--fill-0, #9CA3AF)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Container65() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[#9ca3af] text-[12px] w-[124.11px]">
        <p className="leading-[16px] whitespace-pre-wrap">02:00 PM - 03:30 PM</p>
      </div>
    </div>
  );
}

function Container63() {
  return (
    <div className="relative shrink-0 w-[240px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[4px] items-center relative w-full">
        <Container64 />
        <Container65 />
      </div>
    </div>
  );
}

function Container67() {
  return (
    <div className="relative shrink-0 size-[15px]" data-name="Container">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15 15">
        <g id="Container">
          <path d={svgPaths.p1041200} fill="var(--fill-0, #059669)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Button2() {
  return (
    <div className="bg-[#ecfdf5] content-stretch flex flex-[1_0_0] gap-[8px] h-[40px] items-center justify-center min-h-px min-w-px pb-[10.5px] pt-[9.5px] relative rounded-[9999px]" data-name="Button">
      <Container67 />
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[#059669] text-[14px] text-center w-[52.05px]">
        <p className="leading-[20px] whitespace-pre-wrap">Present</p>
      </div>
    </div>
  );
}

function Container68() {
  return (
    <div className="relative shrink-0 size-[15px]" data-name="Container">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15 15">
        <g id="Container">
          <path d={svgPaths.p1aff8180} fill="var(--fill-0, #6B7280)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Button3() {
  return (
    <div className="bg-[#f9fafb] content-stretch flex flex-[1_0_0] gap-[8px] h-[40px] items-center justify-center min-h-px min-w-px pb-[10.5px] pt-[9.5px] relative rounded-[9999px]" data-name="Button">
      <Container68 />
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[#6b7280] text-[14px] text-center w-[48.41px]">
        <p className="leading-[20px] whitespace-pre-wrap">Absent</p>
      </div>
    </div>
  );
}

function Container66() {
  return (
    <div className="relative shrink-0 w-[240px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[12px] items-start justify-center pt-[4px] relative w-full">
        <Button2 />
        <Button3 />
      </div>
    </div>
  );
}

function BackgroundBorderShadow2() {
  return (
    <div className="bg-white flex-[1_0_0] min-h-px min-w-px opacity-90 relative rounded-[16px] self-stretch" data-name="Background+Border+Shadow">
      <div aria-hidden="true" className="absolute border border-[#f3f4f6] border-solid inset-0 pointer-events-none rounded-[16px] shadow-[0px_2px_10px_0px_rgba(0,0,0,0.03)]" />
      <div className="content-stretch flex flex-col gap-[12px] items-start p-[21px] relative size-full">
        <Container57 />
        <Container63 />
        <Container66 />
      </div>
    </div>
  );
}

function TimelineItem2() {
  return (
    <div className="content-stretch flex gap-[16px] items-start relative shrink-0 w-full" data-name="Timeline Item 3">
      <Container54 />
      <BackgroundBorderShadow2 />
    </div>
  );
}

function TimelineScheduleContent() {
  return (
    <div className="bg-[#f6f7f8] relative rounded-tl-[32px] rounded-tr-[32px] shadow-[0px_-10px_40px_0px_rgba(0,0,0,0.02)] shrink-0 w-full z-[1]" data-name="Timeline / Schedule Content">
      <div className="overflow-x-clip overflow-y-auto size-full">
        <div className="content-stretch flex flex-col gap-[24px] items-start pb-[144.5px] pt-[24px] px-[16px] relative w-full">
          <TimelineItem />
          <TimelineItem1 />
          <TimelineItem2 />
        </div>
      </div>
    </div>
  );
}

export default function TodaysClassSchedule() {
  return (
    <div className="content-stretch flex flex-col isolate items-start relative shadow-[0px_25px_50px_-12px_rgba(0,0,0,0.25)] size-full" data-name="Today\'s Class Schedule" style={{ backgroundImage: "linear-gradient(90deg, rgb(255, 255, 255) 0%, rgb(255, 255, 255) 100%), linear-gradient(90deg, rgb(246, 247, 248) 0%, rgb(246, 247, 248) 100%)" }}>
      <HeaderSection />
      <Nav />
      <TimelineScheduleContent />
    </div>
  );
}