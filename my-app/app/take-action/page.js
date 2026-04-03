import FirstAidAssistant from "@/components/FirstAidAssistant";

export default function TakeActionPage() {
  return (
    <main className="p-6">
      <h1 className="text-2xl font-bold mb-4">Take Action</h1>
      <p className="mb-8">
        Need immediate first aid or emergency guidance? Use the AI assistant below.
      </p>

      <FirstAidAssistant userLocation={{ city: "Dehradun" }} />
    </main>
  );
}
