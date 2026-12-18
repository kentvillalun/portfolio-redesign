import { SectionHeader } from "../ui/SectionHeader"

const projects = [
    {}
]

export const ProjectsSection = ({id}) => {

    return <section id={id} className="flex flex-col gap-6">
        <SectionHeader sectionName={"Projects"} subtitle={"Things I've shipped for problems people actually have."} />

    </section>
}