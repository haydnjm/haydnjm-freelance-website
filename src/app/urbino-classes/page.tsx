import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Urbino Classes",
};

const UrbinoClassesPage = () => {
  return (
    <section className="p-container py-12 md:py-24 lg:py-32">
      <div className="my-5 p-5 border border-red-500">
        <div
          data-urbino-studio="dev-studio-4"
          data-urbino-embed="classes-sections"
          data-urbino-locale="en"
        >
          <a href="https://dev.urbino.studio/s/aa4dca80-51c0-40f1-b30b-464d53fc7ae8/classes">
            See the classes at Dev Studio 4 and book online
          </a>
        </div>
        <script src="https://dev.urbino.studio/embed.js" async></script>
      </div>

      <div className="flex p-5">
        <div className="flex-1 bg-amber-100 border border-y-amber-400 h-[800px]">
          <p> Some text</p>
        </div>
        <div className="flex-1">
          <div
            data-urbino-studio="dev-studio-4"
            data-urbino-embed="experience"
            data-urbino-experience="73ebbc93-20d1-4db5-b92d-b3ad733d6fac"
            data-urbino-layout="vertical"
            data-urbino-locale="en"
          >
            <a href="https://dev.urbino.studio/s/aa4dca80-51c0-40f1-b30b-464d53fc7ae8/classes">
              Book Image test at Dev Studio 4
            </a>
          </div>
          <script src="https://dev.urbino.studio/embed.js" async></script>
        </div>

        <div className="m-5 rounded-2xl border border-green-500">
          <div
            data-urbino-studio="dev-studio-4"
            data-urbino-embed="experience"
            data-urbino-experience="8b5ef824-41d4-487d-88b3-25f8dfc90d99"
            data-urbino-layout="horizontal"
            data-urbino-locale="en"
          >
            <a href="https://dev.urbino.studio/s/aa4dca80-51c0-40f1-b30b-464d53fc7ae8/classes">
              Book Intro to Wheel Throwing at Dev Studio 4
            </a>
          </div>
          <script src="https://dev.urbino.studio/embed.js" async></script>
        </div>
      </div>
    </section>
  );
};

export default UrbinoClassesPage;
