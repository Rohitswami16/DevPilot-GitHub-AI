import { ChatView } from "@/components/chat/chat-view";
import { RequireAuth } from "@/components/providers/require-auth";

// Allow this route to render on request instead of requiring
// an instant prerendered shell.
export const instant = false;

export default async function ChatPage({
    params,
}: {
    params: Promise<{ repoid: string }>;
}) {
    const { repoid } = await params;

    return (
        <RequireAuth>
            <ChatView repoid={repoid} />
        </RequireAuth>
    );
}
