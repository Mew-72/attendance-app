import svgPaths from "./svg-g91pru7ipm";

function Label() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[346px]" data-name="Label">
      <div className="flex flex-col font-['Lexend:Medium',sans-serif] font-medium h-[20px] justify-center leading-[0] relative shrink-0 text-[#6b7280] text-[13px] tracking-[0.65px] uppercase w-[130.52px]">
        <p className="leading-[19.5px] whitespace-pre-wrap">Subject Details</p>
      </div>
    </div>
  );
}

function Container1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Lexend:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#9ca3af] text-[14px] w-full">
        <p className="leading-[21px] whitespace-pre-wrap">Subject Name</p>
      </div>
    </div>
  );
}

function Container2() {
  return (
    <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Lexend:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#d1d5db] text-[18px] w-full">
        <p className="leading-[normal] whitespace-pre-wrap">e.g. Economics</p>
      </div>
    </div>
  );
}

function Input() {
  return (
    <div className="content-stretch flex flex-col items-start overflow-clip pb-[3px] pt-[2px] relative shrink-0 w-full" data-name="Input">
      <Container2 />
    </div>
  );
}

function Container() {
  return (
    <div className="relative shrink-0 w-[348px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[4px] items-start p-[16px] relative w-full">
        <Container1 />
        <Input />
      </div>
    </div>
  );
}

function BackgroundBorderShadow() {
  return (
    <div className="bg-white relative rounded-[12px] shrink-0 w-full" data-name="Background+Border+Shadow">
      <div className="content-stretch flex flex-col items-start overflow-clip p-px relative rounded-[inherit] w-full">
        <Container />
      </div>
      <div aria-hidden="true" className="absolute border border-[#e5e7eb] border-solid inset-0 pointer-events-none rounded-[12px] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.03)]" />
    </div>
  );
}

function SubjectNameField() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-end relative shrink-0 w-full" data-name="Subject Name Field">
      <Label />
      <BackgroundBorderShadow />
    </div>
  );
}

function Label1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[346px]" data-name="Label">
      <div className="flex flex-col font-['Lexend:Medium',sans-serif] font-medium h-[20px] justify-center leading-[0] relative shrink-0 text-[#6b7280] text-[13px] tracking-[0.65px] uppercase w-[164.19px]">
        <p className="leading-[19.5px] whitespace-pre-wrap">Attendance History</p>
      </div>
    </div>
  );
}

function Container4() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Lexend:Regular',sans-serif] font-normal h-[21px] justify-center leading-[0] relative shrink-0 text-[#6b7280] text-[14px] w-[164.77px]">
        <p className="leading-[21px] whitespace-pre-wrap">Total Classes Conducted</p>
      </div>
    </div>
  );
}

function Container3() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <Container4 />
    </div>
  );
}

function Container5() {
  return (
    <div className="absolute content-stretch flex flex-col items-end left-0 overflow-clip right-0 top-[2px]" data-name="Container">
      <div className="flex flex-col font-['Lexend:Medium',sans-serif] font-medium h-[23px] justify-center leading-[0] relative shrink-0 text-[#d1d5db] text-[18px] text-right w-[11.36px]">
        <p className="leading-[normal] whitespace-pre-wrap">0</p>
      </div>
    </div>
  );
}

function Container7() {
  return <div className="flex-[1_0_0] h-[28px] min-h-px min-w-px" data-name="Container" />;
}

function Container6() {
  return (
    <div className="absolute content-stretch flex items-center justify-center left-0 right-0 top-0" data-name="Container">
      <Container7 />
    </div>
  );
}

function Input1() {
  return (
    <div className="h-[28px] overflow-clip relative shrink-0 w-[80px]" data-name="Input">
      <Container5 />
      <Container6 />
    </div>
  );
}

function TotalClasses() {
  return (
    <div className="relative shrink-0 w-[348px]" data-name="Total Classes">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-between p-[16px] relative w-full">
        <Container3 />
        <Input1 />
      </div>
    </div>
  );
}

function Container9() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Lexend:Regular',sans-serif] font-normal h-[21px] justify-center leading-[0] relative shrink-0 text-[#6b7280] text-[14px] w-[116.89px]">
        <p className="leading-[21px] whitespace-pre-wrap">Classes Attended</p>
      </div>
    </div>
  );
}

function Container8() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative">
        <Container9 />
      </div>
    </div>
  );
}

function Container10() {
  return (
    <div className="absolute content-stretch flex flex-col items-end left-0 overflow-clip right-0 top-[2px]" data-name="Container">
      <div className="flex flex-col font-['Lexend:Medium',sans-serif] font-medium h-[23px] justify-center leading-[0] relative shrink-0 text-[#d1d5db] text-[18px] text-right w-[11.36px]">
        <p className="leading-[normal] whitespace-pre-wrap">0</p>
      </div>
    </div>
  );
}

function Container12() {
  return <div className="flex-[1_0_0] h-[28px] min-h-px min-w-px" data-name="Container" />;
}

function Container11() {
  return (
    <div className="absolute content-stretch flex items-center justify-center left-0 right-0 top-0" data-name="Container">
      <Container12 />
    </div>
  );
}

function Input2() {
  return (
    <div className="h-[28px] relative shrink-0 w-[80px]" data-name="Input">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid overflow-clip relative rounded-[inherit] size-full">
        <Container10 />
        <Container11 />
      </div>
    </div>
  );
}

function Attended() {
  return (
    <div className="relative shrink-0 w-[348px]" data-name="Attended">
      <div aria-hidden="true" className="absolute border-[#f3f4f6] border-solid border-t inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-between pb-[16px] pt-[17px] px-[16px] relative w-full">
        <Container8 />
        <Input2 />
      </div>
    </div>
  );
}

function BackgroundBorderShadow1() {
  return (
    <div className="bg-white relative rounded-[12px] shrink-0 w-full" data-name="Background+Border+Shadow">
      <div className="content-stretch flex flex-col items-start overflow-clip p-px relative rounded-[inherit] w-full">
        <TotalClasses />
        <Attended />
      </div>
      <div aria-hidden="true" className="absolute border border-[#e5e7eb] border-solid inset-0 pointer-events-none rounded-[12px] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.03)]" />
    </div>
  );
}

function StatsFields() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-end relative shrink-0 w-full" data-name="Stats Fields">
      <Label1 />
      <BackgroundBorderShadow1 />
    </div>
  );
}

function Label2() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Label">
      <div className="flex flex-col font-['Lexend:Medium',sans-serif] font-medium h-[20px] justify-center leading-[0] relative shrink-0 text-[#6b7280] text-[13px] tracking-[0.65px] uppercase w-[139.61px]">
        <p className="leading-[19.5px] whitespace-pre-wrap">Attendance Goal</p>
      </div>
    </div>
  );
}

function Container15() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Lexend:Regular',sans-serif] font-normal h-[21px] justify-center leading-[0] relative shrink-0 text-[#9ca3af] text-[14px] w-[212.97px]">
        <p className="leading-[21px] whitespace-pre-wrap">Minimum target for this subject</p>
      </div>
    </div>
  );
}

function Container14() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0" data-name="Container">
      <Label2 />
      <Container15 />
    </div>
  );
}

function Container16() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Lexend:Bold',sans-serif] font-bold h-[36px] justify-center leading-[0] relative shrink-0 text-[#308ce8] text-[30px] w-[63.52px]">
        <p className="leading-[36px] whitespace-pre-wrap">75%</p>
      </div>
    </div>
  );
}

function Container13() {
  return (
    <div className="h-[44.5px] relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-row items-end size-full">
        <div className="content-stretch flex items-end justify-between px-[4px] relative size-full">
          <Container14 />
          <Container16 />
        </div>
      </div>
    </div>
  );
}

function Background() {
  return (
    <div className="absolute bg-[#e5e7eb] h-[8px] left-[4px] overflow-clip right-[-4px] rounded-[9999px] top-[20px]" data-name="Background">
      <div className="absolute bg-[#308ce8] bottom-0 left-0 right-1/4 rounded-[9999px] top-0" data-name="Background" />
    </div>
  );
}

function Container18() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Container">
      <div className="content-stretch flex flex-col items-start pl-[241.5px] pr-[80.5px] relative w-full">
        <div className="bg-white relative rounded-[14px] shrink-0 size-[28px]" data-name="Background+Border+Shadow">
          <div aria-hidden="true" className="absolute border border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none rounded-[14px] shadow-[0px_3px_8px_0px_rgba(0,0,0,0.15)]" />
        </div>
      </div>
    </div>
  );
}

function Input3() {
  return (
    <div className="absolute content-stretch flex items-center justify-center left-[4px] right-[-4px] top-[10px]" data-name="Input">
      <Container18 />
    </div>
  );
}

function Container17() {
  return (
    <div className="h-[48px] relative shrink-0 w-full" data-name="Container">
      <Background />
      <Input3 />
    </div>
  );
}

function Button() {
  return (
    <div className="bg-white content-stretch flex flex-col items-center justify-center px-[17px] py-[7px] relative rounded-[9999px] shrink-0" data-name="Button">
      <div aria-hidden="true" className="absolute border border-[#e5e7eb] border-solid inset-0 pointer-events-none rounded-[9999px]" />
      <div className="flex flex-col font-['Lexend:Medium',sans-serif] font-medium h-[20px] justify-center leading-[0] relative shrink-0 text-[#6b7280] text-[13px] text-center w-[26.38px]">
        <p className="leading-[19.5px] whitespace-pre-wrap">65%</p>
      </div>
    </div>
  );
}

function Button1() {
  return (
    <div className="bg-[rgba(48,140,232,0.1)] content-stretch flex flex-col items-center justify-center px-[17px] py-[7px] relative rounded-[9999px] shrink-0" data-name="Button">
      <div aria-hidden="true" className="absolute border border-[rgba(48,140,232,0.2)] border-solid inset-0 pointer-events-none rounded-[9999px]" />
      <div className="flex flex-col font-['Lexend:Semi_Bold',sans-serif] h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[#308ce8] text-[13px] text-center w-[26.83px]">
        <p className="leading-[19.5px] whitespace-pre-wrap">75%</p>
      </div>
    </div>
  );
}

function Button2() {
  return (
    <div className="bg-white content-stretch flex flex-col items-center justify-center px-[17px] py-[7px] relative rounded-[9999px] shrink-0" data-name="Button">
      <div aria-hidden="true" className="absolute border border-[#e5e7eb] border-solid inset-0 pointer-events-none rounded-[9999px]" />
      <div className="flex flex-col font-['Lexend:Medium',sans-serif] font-medium h-[20px] justify-center leading-[0] relative shrink-0 text-[#6b7280] text-[13px] text-center w-[26.64px]">
        <p className="leading-[19.5px] whitespace-pre-wrap">85%</p>
      </div>
    </div>
  );
}

function Button3() {
  return (
    <div className="bg-white content-stretch flex flex-col items-center justify-center px-[17px] py-[7px] relative rounded-[9999px] shrink-0" data-name="Button">
      <div aria-hidden="true" className="absolute border border-[#e5e7eb] border-solid inset-0 pointer-events-none rounded-[9999px]" />
      <div className="flex flex-col font-['Lexend:Medium',sans-serif] font-medium h-[20px] justify-center leading-[0] relative shrink-0 text-[#6b7280] text-[13px] text-center w-[27px]">
        <p className="leading-[19.5px] whitespace-pre-wrap">90%</p>
      </div>
    </div>
  );
}

function GoalPresetPills() {
  return (
    <div className="content-stretch flex gap-[8px] items-start justify-center pt-[8px] relative shrink-0 w-full" data-name="Goal Preset Pills">
      <Button />
      <Button1 />
      <Button2 />
      <Button3 />
    </div>
  );
}

function GoalSliderSection() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start pt-[17px] relative shrink-0 w-full" data-name="Goal Slider Section">
      <Container13 />
      <Container17 />
      <GoalPresetPills />
    </div>
  );
}

function Container19() {
  return (
    <div className="h-[42.25px] relative shrink-0 w-[16.667px]" data-name="Container">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.6667 42.25">
        <g id="Container">
          <path d={svgPaths.p2f915d80} fill="var(--fill-0, #308CE8)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Container20() {
  return (
    <div className="h-[43.185px] relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col h-full items-start pr-[9.34px] relative">
        <div className="flex flex-col font-['Lexend:Regular',sans-serif] font-normal h-[43px] justify-center leading-[21.13px] relative shrink-0 text-[#4e7397] text-[13px] w-[274.66px] whitespace-pre-wrap">
          <p className="mb-0">You can always update these numbers later</p>
          <p>from the subject details page.</p>
        </div>
      </div>
    </div>
  );
}

function InformationalTip() {
  return (
    <div className="bg-[rgba(48,140,232,0.05)] relative rounded-[12px] shrink-0 w-full" data-name="Informational Tip">
      <div aria-hidden="true" className="absolute border border-[rgba(48,140,232,0.1)] border-solid inset-0 pointer-events-none rounded-[12px]" />
      <div className="flex flex-row items-end size-full">
        <div className="content-stretch flex gap-[12px] items-end p-[17px] relative w-full">
          <Container19 />
          <Container20 />
        </div>
      </div>
    </div>
  );
}

function MainFormContent() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[23px] items-start left-0 max-w-[448px] pb-[158.25px] pt-[31px] px-[20px] right-0 top-[58.5px]" data-name="Main - Form Content">
      <SubjectNameField />
      <StatsFields />
      <GoalSliderSection />
      <InformationalTip />
    </div>
  );
}

function Button4() {
  return (
    <div className="relative shrink-0" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center justify-center relative">
        <div className="flex flex-col font-['Lexend:Regular',sans-serif] font-normal h-[26px] justify-center leading-[0] relative shrink-0 text-[#308ce8] text-[17px] text-center w-[55.75px]">
          <p className="leading-[25.5px] whitespace-pre-wrap">Cancel</p>
        </div>
      </div>
    </div>
  );
}

function Heading() {
  return (
    <div className="relative shrink-0" data-name="Heading 1">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative">
        <div className="flex flex-col font-['Lexend:Semi_Bold',sans-serif] h-[22px] justify-center leading-[0] not-italic relative shrink-0 text-[#0e141b] text-[17px] tracking-[-0.425px] w-[97.5px]">
          <p className="leading-[21.25px] whitespace-pre-wrap">Add Subject</p>
        </div>
      </div>
    </div>
  );
}

function Button5() {
  return (
    <div className="relative shrink-0" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center justify-center relative">
        <div className="flex flex-col font-['Lexend:Semi_Bold',sans-serif] h-[26px] justify-center leading-[0] not-italic relative shrink-0 text-[17px] text-[rgba(48,140,232,0.4)] text-center w-[44.3px]">
          <p className="leading-[25.5px] whitespace-pre-wrap">Done</p>
        </div>
      </div>
    </div>
  );
}

function HeaderTopAppBar() {
  return (
    <div className="absolute backdrop-blur-[6px] bg-[rgba(255,255,255,0.8)] content-stretch flex items-center justify-between left-0 pb-[17px] pl-[20px] pr-[20.01px] pt-[16px] right-0 top-0" data-name="Header / TopAppBar">
      <div aria-hidden="true" className="absolute border-[#f3f4f6] border-b border-solid inset-0 pointer-events-none" />
      <Button4 />
      <Heading />
      <Button5 />
    </div>
  );
}

export default function AddNewSubjectForm() {
  return (
    <div className="bg-[#fafafa] relative size-full" data-name="Add New Subject Form">
      <MainFormContent />
      <div className="absolute h-[40px] left-0 right-0 top-[844px]" data-name="Spacer for Bottom Inset" />
      <HeaderTopAppBar />
    </div>
  );
}