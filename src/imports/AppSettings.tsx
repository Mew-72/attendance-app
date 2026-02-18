import svgPaths from "./svg-aqpobxnkc9";

function Container1() {
  return (
    <div className="h-[14px] relative shrink-0 w-[8.633px]" data-name="Container">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8.63333 14">
        <g id="Container">
          <path d={svgPaths.p2134e240} fill="var(--fill-0, #308CE8)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Container2() {
  return (
    <div className="absolute content-stretch flex flex-col items-center left-[-4px] top-[-1px]" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal h-[26px] justify-center leading-[0] not-italic relative shrink-0 text-[#308ce8] text-[17px] text-center w-[39.72px]">
        <p className="leading-[25.5px] whitespace-pre-wrap">Back</p>
      </div>
    </div>
  );
}

function Margin() {
  return (
    <div className="h-[25.5px] relative shrink-0 w-[35.72px]" data-name="Margin">
      <Container2 />
    </div>
  );
}

function Button() {
  return (
    <div className="absolute content-stretch flex items-center left-[-8px] px-[8px] py-[4px] rounded-[4px] top-0" data-name="Button">
      <Container1 />
      <Margin />
    </div>
  );
}

function ButtonMargin() {
  return (
    <div className="h-[36px] relative shrink-0 w-[71.73px]" data-name="Button:margin">
      <Button />
    </div>
  );
}

function Button1() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center relative shrink-0" data-name="Button">
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold h-[26px] justify-center leading-[0] not-italic relative shrink-0 text-[#308ce8] text-[17px] text-center w-[43.09px]">
        <p className="leading-[25.5px] whitespace-pre-wrap">Done</p>
      </div>
    </div>
  );
}

function Container() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-name="Container">
      <ButtonMargin />
      <Button1 />
    </div>
  );
}

function Heading() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Heading 1">
      <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[34px] text-black tracking-[-0.85px] w-full">
        <p className="leading-[42.5px] whitespace-pre-wrap">Settings</p>
      </div>
    </div>
  );
}

function Header() {
  return (
    <div className="backdrop-blur-[12px] bg-[rgba(246,247,248,0.8)] relative shrink-0 w-full z-[2]" data-name="Header">
      <div className="content-stretch flex flex-col gap-[7px] items-start pb-[16px] pt-[48px] px-[20px] relative w-full">
        <Container />
        <Heading />
      </div>
    </div>
  );
}

function Heading1() {
  return (
    <div className="relative shrink-0 w-full" data-name="Heading 2">
      <div className="content-stretch flex flex-col items-start pb-[8px] px-[16px] relative w-full">
        <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#8e8e93] text-[12px] tracking-[0.6px] uppercase w-full">
          <p className="leading-[16px] whitespace-pre-wrap">Appearance</p>
        </div>
      </div>
    </div>
  );
}

function Container6() {
  return (
    <div className="relative shrink-0 size-[15px]" data-name="Container">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15 15">
        <g id="Container">
          <path d={svgPaths.p6bd8480} fill="var(--fill-0, #475569)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Background() {
  return (
    <div className="bg-[#f1f5f9] content-stretch flex items-center justify-center relative rounded-[6px] shrink-0 size-[28px]" data-name="Background">
      <Container6 />
    </div>
  );
}

function Container7() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal h-[26px] justify-center leading-[0] not-italic relative shrink-0 text-[17px] text-black w-[88.47px]">
        <p className="leading-[25.5px] whitespace-pre-wrap">Dark Mode</p>
      </div>
    </div>
  );
}

function Container5() {
  return (
    <div className="content-stretch flex gap-[12px] items-center relative shrink-0" data-name="Container">
      <Background />
      <Container7 />
    </div>
  );
}

function Label() {
  return <div className="bg-[#e2e8f0] h-[28px] rounded-[9999px] shrink-0 w-full" data-name="Label" />;
}

function Container8() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[48px]" data-name="Container">
      <Label />
      <div className="absolute bg-white right-[20px] rounded-[9999px] size-[28px] top-0" data-name="Input">
        <div aria-hidden="true" className="absolute border-4 border-[#6b7280] border-solid inset-0 pointer-events-none rounded-[9999px] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)]" />
      </div>
    </div>
  );
}

function Margin1() {
  return (
    <div className="content-stretch flex flex-col items-start pr-[8px] relative shrink-0 w-[56px]" data-name="Margin">
      <Container8 />
    </div>
  );
}

function Container4() {
  return (
    <div className="min-h-[52px] relative shrink-0 w-[356px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-between min-h-[inherit] p-[16px] relative w-full">
        <Container5 />
        <Margin1 />
      </div>
    </div>
  );
}

function BackgroundBorderShadow() {
  return (
    <div className="bg-white relative rounded-[12px] shrink-0 w-full" data-name="Background+Border+Shadow">
      <div className="content-stretch flex flex-col items-start overflow-clip p-px relative rounded-[inherit] w-full">
        <Container4 />
      </div>
      <div aria-hidden="true" className="absolute border border-[rgba(0,0,0,0.05)] border-solid inset-0 pointer-events-none rounded-[12px] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)]" />
    </div>
  );
}

function Section() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Section">
      <Heading1 />
      <BackgroundBorderShadow />
    </div>
  );
}

function Heading2() {
  return (
    <div className="relative shrink-0 w-full" data-name="Heading 2">
      <div className="content-stretch flex flex-col items-start pb-[8px] px-[16px] relative w-full">
        <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#8e8e93] text-[12px] tracking-[0.6px] uppercase w-full">
          <p className="leading-[16px] whitespace-pre-wrap">Attendance Goal</p>
        </div>
      </div>
    </div>
  );
}

function Container11() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium h-[26px] justify-center leading-[0] not-italic relative shrink-0 text-[17px] text-black w-[133.98px]">
        <p className="leading-[25.5px] whitespace-pre-wrap">Semester Target</p>
      </div>
    </div>
  );
}

function Container12() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold h-[32px] justify-center leading-[0] not-italic relative shrink-0 text-[#308ce8] text-[24px] w-[53.03px]">
        <p className="leading-[32px] whitespace-pre-wrap">75%</p>
      </div>
    </div>
  );
}

function Container10() {
  return (
    <div className="content-stretch flex items-end justify-between relative shrink-0 w-full" data-name="Container">
      <Container11 />
      <Container12 />
    </div>
  );
}

function Background1() {
  return (
    <div className="bg-[#e2e8f0] flex-[1_0_0] h-[4px] min-h-px min-w-px relative rounded-[9999px]" data-name="Background">
      <div className="absolute bg-white border border-[rgba(0,0,0,0.1)] border-solid left-[231px] rounded-[8px] shadow-[0px_3px_8px_0px_rgba(0,0,0,0.15)] size-[16px] top-[-12px]" data-name="Background+Border+Shadow" />
    </div>
  );
}

function Container14() {
  return (
    <div className="content-stretch flex items-center justify-center py-px relative shrink-0 w-full" data-name="Container">
      <Background1 />
    </div>
  );
}

function Input() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col h-[6px] items-start left-0 opacity-0 right-0 top-[13px]" data-name="Input">
      <Container14 />
    </div>
  );
}

function Container13() {
  return (
    <div className="h-[26.875px] relative shrink-0 w-full" data-name="Container">
      <div className="absolute bg-[#f1f5f9] h-[6px] left-0 right-0 rounded-[9999px] top-[13px]" data-name="Background" />
      <div className="absolute bg-[#308ce8] h-[6px] left-0 right-1/4 rounded-[9999px] top-[13px]" data-name="Background" />
      <div className="-translate-y-1/2 absolute bg-white border border-[rgba(0,0,0,0.05)] border-solid h-[28px] left-[70.68%] right-[20.68%] rounded-[9999px] shadow-[0px_2px_8px_0px_rgba(0,0,0,0.15)] top-[calc(50%+2.56px)]" data-name="Background+Border+Shadow" />
      <Input />
    </div>
  );
}

function Container15() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[0.755px] relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[17.88px] not-italic relative shrink-0 text-[#8e8e93] text-[13px] w-full whitespace-pre-wrap">
        <p className="mb-0">Set the minimum attendance required for your</p>
        <p className="mb-0">{`semester exams. We'll track your progress and`}</p>
        <p>{`notify you if you're below this threshold.`}</p>
      </div>
    </div>
  );
}

function Container9() {
  return (
    <div className="relative shrink-0 w-[356px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[16px] items-start p-[16px] relative w-full">
        <Container10 />
        <Container13 />
        <Container15 />
      </div>
    </div>
  );
}

function BackgroundBorderShadow1() {
  return (
    <div className="bg-white relative rounded-[12px] shrink-0 w-full" data-name="Background+Border+Shadow">
      <div className="content-stretch flex flex-col items-start overflow-clip p-px relative rounded-[inherit] w-full">
        <Container9 />
      </div>
      <div aria-hidden="true" className="absolute border border-[rgba(0,0,0,0.05)] border-solid inset-0 pointer-events-none rounded-[12px] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)]" />
    </div>
  );
}

function Section1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Section">
      <Heading2 />
      <BackgroundBorderShadow1 />
    </div>
  );
}

function Heading3() {
  return (
    <div className="relative shrink-0 w-full" data-name="Heading 2">
      <div className="content-stretch flex flex-col items-start pb-[8px] px-[16px] relative w-full">
        <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#8e8e93] text-[12px] tracking-[0.6px] uppercase w-full">
          <p className="leading-[16px] whitespace-pre-wrap">Reminders</p>
        </div>
      </div>
    </div>
  );
}

function Container17() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal h-[26px] justify-center leading-[0] not-italic relative shrink-0 text-[17px] text-black w-[117.11px]">
        <p className="leading-[25.5px] whitespace-pre-wrap">Daily Check-in</p>
      </div>
    </div>
  );
}

function Label1() {
  return <div className="bg-[#9faae0] h-[28px] rounded-[9999px] shrink-0 w-full" data-name="Label" />;
}

function Svg() {
  return (
    <div className="relative shrink-0 size-[28px]" data-name="SVG">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 28 28">
        <g id="SVG">
          <path d={svgPaths.p312c5b00} fill="var(--fill-0, white)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function ImageFill() {
  return (
    <div className="relative shrink-0 size-[28px]" data-name="image fill">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[inherit] size-full">
        <Svg />
      </div>
    </div>
  );
}

function Input1() {
  return (
    <div className="absolute bg-[#2563eb] content-stretch flex flex-col items-start p-[4px] right-[-4px] rounded-[9999px] size-[36px] top-[-4px]" data-name="Input">
      <div aria-hidden="true" className="absolute border-4 border-[#9faae0] border-solid inset-0 pointer-events-none rounded-[9999px] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)]" />
      <ImageFill />
    </div>
  );
}

function Container18() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[48px]" data-name="Container">
      <Label1 />
      <Input1 />
    </div>
  );
}

function Margin2() {
  return (
    <div className="content-stretch flex flex-col items-start pr-[8px] relative shrink-0 w-[56px]" data-name="Margin">
      <Container18 />
    </div>
  );
}

function Container16() {
  return (
    <div className="min-h-[52px] relative shrink-0 w-[356px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-between min-h-[inherit] p-[16px] relative w-full">
        <Container17 />
        <Margin2 />
      </div>
    </div>
  );
}

function Container19() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative">
        <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal h-[26px] justify-center leading-[0] not-italic relative shrink-0 text-[17px] text-black w-[39.91px]">
          <p className="leading-[25.5px] whitespace-pre-wrap">Time</p>
        </div>
      </div>
    </div>
  );
}

function Background2() {
  return (
    <div className="bg-[#f1f5f9] relative rounded-[6px] shrink-0" data-name="Background">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start px-[12px] py-[6px] relative">
        <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold h-[26px] justify-center leading-[0] not-italic relative shrink-0 text-[#308ce8] text-[17px] w-[82.28px]">
          <p className="leading-[25.5px] whitespace-pre-wrap">09:00 AM</p>
        </div>
      </div>
    </div>
  );
}

function HorizontalBorder() {
  return (
    <div className="min-h-[52px] relative shrink-0 w-[356px]" data-name="HorizontalBorder">
      <div aria-hidden="true" className="absolute border-[#f1f5f9] border-solid border-t inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-between min-h-[inherit] pb-[16px] pt-[17px] px-[16px] relative w-full">
        <Container19 />
        <Background2 />
      </div>
    </div>
  );
}

function Container20() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative">
        <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal h-[26px] justify-center leading-[0] not-italic relative shrink-0 text-[17px] text-black w-[147.59px]">
          <p className="leading-[25.5px] whitespace-pre-wrap">Include Weekends</p>
        </div>
      </div>
    </div>
  );
}

function Label2() {
  return <div className="bg-[#e2e8f0] h-[28px] rounded-[9999px] shrink-0 w-full" data-name="Label" />;
}

function Container21() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[48px]" data-name="Container">
      <Label2 />
      <div className="absolute bg-white right-[20px] rounded-[9999px] size-[28px] top-0" data-name="Input">
        <div aria-hidden="true" className="absolute border-4 border-[#6b7280] border-solid inset-0 pointer-events-none rounded-[9999px] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)]" />
      </div>
    </div>
  );
}

function Margin3() {
  return (
    <div className="relative shrink-0 w-[56px]" data-name="Margin">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pr-[8px] relative w-full">
        <Container21 />
      </div>
    </div>
  );
}

function HorizontalBorder1() {
  return (
    <div className="min-h-[52px] relative shrink-0 w-[356px]" data-name="HorizontalBorder">
      <div aria-hidden="true" className="absolute border-[#f1f5f9] border-solid border-t inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-between min-h-[inherit] pb-[16px] pt-[17px] px-[16px] relative w-full">
        <Container20 />
        <Margin3 />
      </div>
    </div>
  );
}

function BackgroundBorderShadow2() {
  return (
    <div className="bg-white relative rounded-[12px] shrink-0 w-full" data-name="Background+Border+Shadow">
      <div className="content-stretch flex flex-col items-start overflow-clip p-px relative rounded-[inherit] w-full">
        <Container16 />
        <HorizontalBorder />
        <HorizontalBorder1 />
      </div>
      <div aria-hidden="true" className="absolute border border-[rgba(0,0,0,0.05)] border-solid inset-0 pointer-events-none rounded-[12px] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)]" />
    </div>
  );
}

function Section2() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Section">
      <Heading3 />
      <BackgroundBorderShadow2 />
    </div>
  );
}

function Heading4() {
  return (
    <div className="relative shrink-0 w-full" data-name="Heading 2">
      <div className="content-stretch flex flex-col items-start pb-[8px] px-[16px] relative w-full">
        <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#8e8e93] text-[12px] tracking-[0.6px] uppercase w-full">
          <p className="leading-[16px] whitespace-pre-wrap">Support</p>
        </div>
      </div>
    </div>
  );
}

function Container23() {
  return (
    <div className="relative shrink-0 size-[16.667px]" data-name="Container">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.6667 16.6667">
        <g id="Container">
          <path d={svgPaths.p16f8b100} fill="var(--fill-0, #308CE8)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Background3() {
  return (
    <div className="bg-[#eff6ff] content-stretch flex items-center justify-center relative rounded-[4px] shrink-0 size-[28px]" data-name="Background">
      <Container23 />
    </div>
  );
}

function Container24() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal h-[26px] justify-center leading-[0] not-italic relative shrink-0 text-[17px] text-black w-[95.94px]">
        <p className="leading-[25.5px] whitespace-pre-wrap">Help Center</p>
      </div>
    </div>
  );
}

function Container22() {
  return (
    <div className="content-stretch flex gap-[12px] items-center relative shrink-0" data-name="Container">
      <Background3 />
      <Container24 />
    </div>
  );
}

function Container25() {
  return (
    <div className="h-[10px] relative shrink-0 w-[6.167px]" data-name="Container">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6.16667 10">
        <g id="Container">
          <path d={svgPaths.p2ba68100} fill="var(--fill-0, #94A3B8)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Link() {
  return (
    <div className="min-h-[52px] relative shrink-0 w-[356px]" data-name="Link">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-between min-h-[inherit] p-[16px] relative w-full">
        <Container22 />
        <Container25 />
      </div>
    </div>
  );
}

function Container27() {
  return (
    <div className="relative shrink-0 size-[16.667px]" data-name="Container">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.6667 16.6667">
        <g id="Container">
          <path d={svgPaths.p39c92920} fill="var(--fill-0, #16A34A)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Background4() {
  return (
    <div className="bg-[#f0fdf4] content-stretch flex items-center justify-center relative rounded-[4px] shrink-0 size-[28px]" data-name="Background">
      <Container27 />
    </div>
  );
}

function Container28() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal h-[26px] justify-center leading-[0] not-italic relative shrink-0 text-[17px] text-black w-[32.64px]">
        <p className="leading-[25.5px] whitespace-pre-wrap">FAQ</p>
      </div>
    </div>
  );
}

function Container26() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[12px] items-center relative">
        <Background4 />
        <Container28 />
      </div>
    </div>
  );
}

function Container29() {
  return (
    <div className="h-[10px] relative shrink-0 w-[6.167px]" data-name="Container">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6.16667 10">
        <g id="Container">
          <path d={svgPaths.p2ba68100} fill="var(--fill-0, #94A3B8)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Link1() {
  return (
    <div className="min-h-[52px] relative shrink-0 w-[356px]" data-name="Link">
      <div aria-hidden="true" className="absolute border-[#f1f5f9] border-solid border-t inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-between min-h-[inherit] pb-[16px] pt-[17px] px-[16px] relative w-full">
        <Container26 />
        <Container29 />
      </div>
    </div>
  );
}

function BackgroundBorderShadow3() {
  return (
    <div className="bg-white relative rounded-[12px] shrink-0 w-full" data-name="Background+Border+Shadow">
      <div className="content-stretch flex flex-col items-start overflow-clip p-px relative rounded-[inherit] w-full">
        <Link />
        <Link1 />
      </div>
      <div aria-hidden="true" className="absolute border border-[rgba(0,0,0,0.05)] border-solid inset-0 pointer-events-none rounded-[12px] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)]" />
    </div>
  );
}

function Section3() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Section">
      <Heading4 />
      <BackgroundBorderShadow3 />
    </div>
  );
}

function Container30() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium h-[26px] justify-center leading-[0] not-italic relative shrink-0 text-[#ff3b30] text-[17px] text-center w-[64px]">
        <p className="leading-[25.5px] whitespace-pre-wrap">Log Out</p>
      </div>
    </div>
  );
}

function Button2() {
  return (
    <div className="min-h-[52px] relative shrink-0 w-[356px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center min-h-[inherit] pb-[16px] pt-[15px] px-[16px] relative w-full">
        <Container30 />
      </div>
    </div>
  );
}

function BackgroundBorderShadow4() {
  return (
    <div className="bg-white relative rounded-[12px] shrink-0 w-full" data-name="Background+Border+Shadow">
      <div className="content-stretch flex flex-col items-start overflow-clip p-px relative rounded-[inherit] w-full">
        <Button2 />
      </div>
      <div aria-hidden="true" className="absolute border border-[rgba(0,0,0,0.05)] border-solid inset-0 pointer-events-none rounded-[12px] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)]" />
    </div>
  );
}

function Container32() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[#8e8e93] text-[13px] text-center w-[162.44px]">
        <p className="leading-[19.5px] whitespace-pre-wrap">Attendance Tracker v1.2.0</p>
      </div>
    </div>
  );
}

function Container33() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal h-[17px] justify-center leading-[0] not-italic relative shrink-0 text-[#cbd5e1] text-[11px] text-center w-[60.89px]">
        <p className="leading-[16.5px] whitespace-pre-wrap">Build 30421</p>
      </div>
    </div>
  );
}

function Container31() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full" data-name="Container">
      <Container32 />
      <Container33 />
    </div>
  );
}

function Section4() {
  return (
    <div className="content-stretch flex flex-col gap-[31px] items-start relative shrink-0 w-full" data-name="Section">
      <BackgroundBorderShadow4 />
      <Container31 />
    </div>
  );
}

function Container3() {
  return (
    <div className="relative shrink-0 w-full z-[1]" data-name="Container">
      <div className="content-stretch flex flex-col gap-[32px] items-start pb-[128px] px-[16px] relative w-full">
        <Section />
        <Section1 />
        <Section2 />
        <Section3 />
        <Section4 />
      </div>
    </div>
  );
}

function Main() {
  return (
    <div className="content-stretch flex flex-col isolate items-start max-w-[448px] relative shrink-0 w-full" data-name="Main">
      <Header />
      <Container3 />
    </div>
  );
}

function Container35() {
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

function Container36() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold h-[15px] justify-center leading-[0] not-italic relative shrink-0 text-[#47a7eb] text-[10px] tracking-[0.5px] uppercase w-[32.58px]">
        <p className="leading-[15px] whitespace-pre-wrap">Home</p>
      </div>
    </div>
  );
}

function Link2() {
  return (
    <div className="content-stretch flex flex-col gap-[6px] items-center relative shrink-0" data-name="Link">
      <Container35 />
      <Container36 />
    </div>
  );
}

function Container37() {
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

function Container38() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold h-[15px] justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[10px] tracking-[0.5px] uppercase w-[56.99px]">
        <p className="leading-[15px] whitespace-pre-wrap">Subjects</p>
      </div>
    </div>
  );
}

function Link3() {
  return (
    <div className="content-stretch flex flex-col gap-[6px] items-center relative shrink-0" data-name="Link">
      <Container37 />
      <Container38 />
    </div>
  );
}

function Container39() {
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

function Container40() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold h-[15px] justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[10px] tracking-[0.5px] uppercase w-[37.36px]">
        <p className="leading-[15px] whitespace-pre-wrap">Today</p>
      </div>
    </div>
  );
}

function Link4() {
  return (
    <div className="content-stretch flex flex-col gap-[6px] items-center relative shrink-0" data-name="Link">
      <Container39 />
      <Container40 />
    </div>
  );
}

function Container41() {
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

function Container42() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold h-[15px] justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[10px] tracking-[0.5px] uppercase w-[54.47px]">
        <p className="leading-[15px] whitespace-pre-wrap">Settings</p>
      </div>
    </div>
  );
}

function Link5() {
  return (
    <div className="content-stretch flex flex-col gap-[6px] items-center relative shrink-0" data-name="Link">
      <Container41 />
      <Container42 />
    </div>
  );
}

function Container34() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-between relative w-full">
        <Link2 />
        <Link3 />
        <Link4 />
        <Link5 />
      </div>
    </div>
  );
}

function Nav() {
  return (
    <div className="absolute backdrop-blur-[12px] bg-[rgba(255,255,255,0.9)] bottom-0 content-stretch flex flex-col items-start left-0 max-w-[448px] pb-[32px] pt-[17px] px-[32px] w-[390px]" data-name="Nav">
      <div aria-hidden="true" className="absolute border-[#f1f5f9] border-solid border-t inset-0 pointer-events-none" />
      <Container34 />
    </div>
  );
}

export default function AppSettings() {
  return (
    <div className="bg-[#f6f7f8] content-stretch flex flex-col items-start relative size-full" data-name="App Settings">
      <Main />
      <Nav />
    </div>
  );
}