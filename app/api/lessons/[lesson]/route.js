import Lessons from "@/model/lessons.model";

export async function GET(_, context) {
  try {
    await connectDB();
    const { lesson } = await context.params;
    const curs = await Lessons.findById(lesson);

    return new Response(JSON.stringify(curs), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("❌ Error fetching answers:", error);
    return new Response("Failed to fetch answers", { status: 500 });
  }
}