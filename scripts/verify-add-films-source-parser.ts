import { resolveSourceStatement } from "@/lib/source-link-parser";

type VerificationCase = {
  expectedProperty: string;
  expectedValue: string;
  name: string;
  source: "internet_archive" | "commons" | "youtube";
  url: string;
};

const verificationCases: VerificationCase[] = [
  {
    name: "Internet Archive item page",
    source: "internet_archive",
    url: "https://archive.org/details/deadsouls1909",
    expectedProperty: "P724",
    expectedValue: "deadsouls1909"
  },
  {
    name: "Internet Archive direct file URL",
    source: "internet_archive",
    url: "https://archive.org/download/deadsouls1909/Dead_Souls_1909.mp4",
    expectedProperty: "P724",
    expectedValue: "deadsouls1909"
  },
  {
    name: "YouTube watch URL",
    source: "youtube",
    url: "https://www.youtube.com/watch?v=gl1aHhXnN1k",
    expectedProperty: "P1651",
    expectedValue: "gl1aHhXnN1k"
  },
  {
    name: "YouTube short URL",
    source: "youtube",
    url: "https://youtu.be/gl1aHhXnN1k",
    expectedProperty: "P1651",
    expectedValue: "gl1aHhXnN1k"
  },
  {
    name: "Commons file page",
    source: "commons",
    url: "https://commons.wikimedia.org/wiki/File:Example_video.ogv",
    expectedProperty: "P10",
    expectedValue: "Example_video.ogv"
  },
  {
    name: "Commons redirect file URL",
    source: "commons",
    url: "https://commons.wikimedia.org/wiki/Special:Redirect/file/Example_video.ogv",
    expectedProperty: "P10",
    expectedValue: "Example_video.ogv"
  },
  {
    name: "Commons thumbnail URL",
    source: "commons",
    url: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ab/Example_video.ogv/1200px-Example_video.ogv.jpg",
    expectedProperty: "P10",
    expectedValue: "Example_video.ogv"
  }
];

let hasFailure = false;

for (const verificationCase of verificationCases) {
  const resolved = resolveSourceStatement(verificationCase.source, verificationCase.url);
  const isMatch =
    resolved.isValid &&
    resolved.property === verificationCase.expectedProperty &&
    resolved.value === verificationCase.expectedValue;

  if (!isMatch) {
    hasFailure = true;
  }

  console.log(
    JSON.stringify(
      {
        expectedProperty: verificationCase.expectedProperty,
        expectedValue: verificationCase.expectedValue,
        isMatch,
        name: verificationCase.name,
        resolved
      },
      null,
      2
    )
  );
}

if (hasFailure) {
  process.exitCode = 1;
}
