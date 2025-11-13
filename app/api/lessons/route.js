import connectDB from "@/lib/connectDB";
import Lessons from "@/model/lessons.model";

export async function GET() {
  try {
    await connectDB();
    const lessens = await Lessons.find();
    return new Response(JSON.stringify(lessens), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("❌ Error fetching answers:", error);
    return new Response("Failed to fetch answers", { status: 500 });
  }
}

export async function POST(request) {
  try {
    const { name, description, type, image, price } = await request.json();
    await connectDB();
    const newLessen = new Lessons({ name, description, type, image, price });
    await newLessen.save();
    return new Response(JSON.stringify(newLessen), {
      status: 201,
      headers: { "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("❌ Error creating lessen:", error);
    return new Response("Failed to create lessen", { status: 500 });
  }
}
