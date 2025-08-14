import ResumeBuider from "./_components/resume-builder";

const { getResume } = require("@/actions/resume")

const ResumePage = async () => {
  const resume = await getResume();

  return (
    <div className="container mx-auto py-6">
      <ResumeBuider initialContent={resume?.content} />
    </div>
  );
};

export default ResumePage;