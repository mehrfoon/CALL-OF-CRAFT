package com.callofcraft;

import org.java_websocket.WebSocket;
import org.java_websocket.handshake.ClientHandshake;
import org.java_websocket.server.WebSocketServer;
import java.net.InetSocketAddress;
import java.util.UUID;

public final class LanRelayServer extends WebSocketServer {
    private static final int MAX_PLAYERS = 8;

    public LanRelayServer(int port) {
        super(new InetSocketAddress("0.0.0.0", port));
        setReuseAddr(true);
    }

    @Override public void onOpen(WebSocket conn, ClientHandshake handshake) {
        if (getConnections().size() > MAX_PLAYERS) {
            conn.close(1008, "ROOM_FULL");
            return;
        }
        conn.setAttachment(UUID.randomUUID().toString());
        int team = (getConnections().size() - 1) % 2;
        conn.send("{\"type\":\"welcome\",\"id\":\"" + conn.getAttachment() + "\",\"team\":" + team + ",\"capacity\":" + MAX_PLAYERS + "}");
        broadcastExcept("{\"type\":\"peer-count\",\"count\":" + getConnections().size() + "}", conn);
    }

    @Override public void onMessage(WebSocket conn, String message) {
        if (message == null || message.length() > 8192) return;
        String packet = "{\"type\":\"relay\",\"from\":\"" + conn.getAttachment() + "\",\"data\":" + message + "}";
        for (WebSocket peer : getConnections()) {
            if (peer.isOpen()) peer.send(packet);
        }
    }

    @Override public void onClose(WebSocket conn, int code, String reason, boolean remote) {
        broadcast("{\"type\":\"peer-left\",\"id\":\"" + conn.getAttachment() + "\"}");
        broadcast("{\"type\":\"peer-count\",\"count\":" + getConnections().size() + "}");
    }

    @Override public void onError(WebSocket conn, Exception ex) { }
    @Override public void onStart() { }

    private void broadcastExcept(String message, WebSocket excluded) {
        for (WebSocket peer : getConnections()) {
            if (peer != excluded && peer.isOpen()) peer.send(message);
        }
    }
}
