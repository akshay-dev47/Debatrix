import { useEffect, useRef } from "react";

interface JitsiEmbedProps {
  roomCode: string;
  userName: string;
}

export function JitsiEmbed({ roomCode, userName }: JitsiEmbedProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const apiRef = useRef<any>(null);

  useEffect(() => {
    if (!containerRef.current || !roomCode) return;

    // Configuration for Jitsi
    const options = {
      roomName: `debatrix-${roomCode}`,
      width: "100%",
      height: 420,
      parentNode: containerRef.current,
      noSSL: false,
      
      // Initial settings
      configOverwrite: {
        startWithVideoMuted: false,
        startWithAudioMuted: false,
        enableWelcomePage: false,
        disableRemoteControl: false,
      },
      
      // Control which buttons appear in UI
      interfaceConfigOverwrite: {
        TOOLBAR_BUTTONS: [
          "microphone",
          "camera",
          "desktop",
          "fullscreen",
          "hangup"
        ],
        MOBILE_TOOLBAR_BUTTONS: [
          "microphone",
          "camera",
          "hangup"
        ],
        SHOW_CHROME_EXTENSION_BANNER: false,
      },
      
      // User info
      userInfo: {
        displayName: userName || "Debater",
      },
      jwt: undefined,
    };

    try {
      // Create the API object
      const api = new (window as any).JitsiMeetExternalAPI(
        "meet.jit.si",
        options
      );

      apiRef.current = api;

      // Listen for events
      api.addEventListener("videoConferenceJoined", () => {
        console.log("[Jitsi] User joined the room");
      });

      api.addEventListener("videoConferenceLeft", () => {
        console.log("[Jitsi] User left the room");
      });

      api.addEventListener("participantJoined", (participant: any) => {
        console.log("[Jitsi] New participant:", participant);
      });

      api.addEventListener("participantLeft", (participant: any) => {
        console.log("[Jitsi] Participant left:", participant);
      });

      // Cleanup on unmount
      return () => {
        if (apiRef.current) {
          apiRef.current.dispose();
          apiRef.current = null;
        }
      };
    } catch (error) {
      console.error("[Jitsi] Error initializing:", error);
    }
  }, [roomCode, userName]);

  return (
    <div
      ref={containerRef}
      style={{
        width: "100%",
        height: "420px",
        backgroundColor: "#000",
        borderRadius: "1rem",
        overflow: "hidden",
      }}
    />
  );
}



