import { client } from "./src/sanity/lib/client";

async function checkDocs() {
  try {
    const counts = await client.fetch(`{
      "projects": count(*[_type == "project"]),
      "resume": count(*[_type == "resume"]),
      "profile": count(*[_type == "profile"]),
      "education": count(*[_type == "education"]),
      "additionalInfo": count(*[_type == "additionalInfo"]),
      "resume_data": *[_type == "resume"][0] {
        "projects_count": count(projects),
        "education_count": count(education),
        "additionalInfo": additionalInfo
      }
    }`);
    console.log(JSON.stringify(counts, null, 2));
  } catch (err) {
    console.error("Sanity fetch failed:", err);
  }
}

checkDocs();
