import { RequestForm } from "@/components/forms/request-form";
import { Container } from "@/components/ui/container";
import { TickIcon } from "@/components/ui/icons";
import { assessmentContent } from "../attack-surface.content";

type GroupProps = (typeof assessmentContent.groups)[number] & {
  number: string;
  /** On phones the title runs across the page. */
  isWide: boolean;
};

function Group({ number, isWide, title, items }: GroupProps) {
  return (
    <div className="relative pl-[10.8px] lg:pl-3">
      <div
        aria-hidden="true"
        className="absolute inset-y-0 -left-[0.5px] dash-y-fit text-white/21 [--dash-length:5.48px] [--dash-period:7.308px] lg:-left-px lg:text-white/25 lg:[--dash-length:6.09px] lg:[--dash-period:8.12px]"
      />
      <h3
        className={`flex max-w-[334.2px] items-end gap-[6.4px] rounded-[2px] bg-control p-[7.3px] type-title text-[21.6px] leading-[1.2] text-white/90 lg:w-fit lg:max-w-none lg:p-2 lg:text-2xl lg:whitespace-nowrap ${isWide ? "w-full" : "w-fit"}`}
      >
        <span
          aria-hidden="true"
          className="font-paper text-[12.6px] leading-[15px] font-medium tracking-[0.13em] text-white/70 lg:text-sm lg:leading-[17px]"
        >
          {number}
        </span>
        <span className="max-lg:relative max-lg:top-px">{title}</span>
      </h3>
      <ul className="mt-[18px] flex flex-col gap-[16.2px] lg:mt-5 lg:gap-[18px]">
        {items.map((item) => (
          <li
            key={item}
            className={`flex items-center gap-[10.8px] text-[14.4px] leading-[19px] tracking-[-0.02em] text-white/80 lg:gap-3 lg:text-base lg:leading-[21px] ${isWide ? "" : "first:leading-[21.6px] first:tracking-normal first:text-white/85 lg:first:leading-6"}`}
          >
            <TickIcon className="size-[18px] shrink-0 text-green lg:size-5" />
            <span className="max-lg:relative max-lg:top-px">{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function AssessmentSection() {
  const { title, groups, formTitle } = assessmentContent;

  return (
    <section
      aria-labelledby="assessment-title"
      className="py-[34px] lg:pt-[120px] lg:pb-[240px]"
    >
      <Container>
        <h2
          id="assessment-title"
          className="type-heading max-lg:leading-[31px]"
        >
          {title[0]} <br />
          {title[1]}
        </h2>
        <div className="mt-8 lg:mt-[68px] lg:flex lg:justify-between lg:gap-10">
          <div className="flex flex-col gap-10 lg:w-[364px] lg:shrink-0 lg:gap-[52px]">
            {groups.map((group, index) => (
              <Group
                key={group.title}
                number={`0${index + 1}`}
                isWide={index === 0}
                {...group}
              />
            ))}
          </div>
          <div className="mt-[49px] min-w-0 lg:mt-0 lg:w-[678px]">
            <h3
              id="request-title"
              className="text-xl leading-6 tracking-[-0.02em] lg:text-2xl lg:leading-[31px]"
            >
              {formTitle}
            </h3>
            <div className="mt-3 lg:mt-[18px] max-lg:[&_[type=submit]>span]:pr-[10.8px]">
              <RequestForm
                source="attack-surface-assessment"
                look="lined"
                submitLabel="Submit"
                nextStep="to set up your assessment"
                labelledBy="request-title"
                sentClassName="lg:min-h-[772px]"
              />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
