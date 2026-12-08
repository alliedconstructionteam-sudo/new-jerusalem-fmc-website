import json
from datetime import datetime, timezone
from pathlib import Path

from yt_dlp import YoutubeDL


PLAYLISTS = {
    "sermons": "PLX5k0JrjGJhRvfCf0if80IdeGpnhINOqN",
    "worship": "PLX5k0JrjGJhR7z2M56YM1SGHI01VVaCIk",
}
# Choir performance mistakenly included in the Sermons playlist; omit it from
# the website's sermon cards until the source YouTube playlist is corrected.
EXCLUDED_VIDEO_IDS = {
    "sermons": {"H68rJ0SxMFU"},
}
OUTPUT = Path(__file__).with_name("videos.json")


def published_timestamp(video):
    timestamp = video.get("timestamp") or video.get("release_timestamp")
    if timestamp is not None:
        return float(timestamp)

    upload_date = video.get("upload_date")
    if upload_date:
        date = datetime.strptime(upload_date, "%Y%m%d").replace(tzinfo=timezone.utc)
        return date.timestamp()
    return None


def fetch_latest(name, playlist_id):
    url = f"https://www.youtube.com/playlist?list={playlist_id}"
    options = {
        "quiet": True,
        "no_warnings": True,
        "skip_download": True,
        "ignoreerrors": True,
        "extract_flat": False,
        "socket_timeout": 30,
        "retries": 2,
        "extractor_retries": 2,
    }

    with YoutubeDL(options) as youtube:
        playlist = youtube.extract_info(url, download=False)

    if not playlist:
        return []

    videos = []
    for video in playlist.get("entries") or []:
        if not isinstance(video, dict) or not video.get("id"):
            continue
        if video["id"] in EXCLUDED_VIDEO_IDS.get(name, set()):
            continue

        timestamp = published_timestamp(video)
        if timestamp is None:
            continue

        item = {
            "id": video["id"],
            "title": video.get("title") or "Watch on YouTube",
            "date": datetime.fromtimestamp(timestamp, timezone.utc)
            .isoformat(timespec="seconds")
            .replace("+00:00", "Z"),
        }
        try:
            item["playlistIndex"] = int(video["playlist_index"])
        except (KeyError, TypeError, ValueError):
            pass
        videos.append((timestamp, item))

    videos.sort(key=lambda pair: pair[0], reverse=True)
    return [item for _, item in videos[:6]]


try:
    data = json.loads(OUTPUT.read_text(encoding="utf-8"))
except (OSError, json.JSONDecodeError):
    data = {}

for name, playlist_id in PLAYLISTS.items():
    try:
        latest = fetch_latest(name, playlist_id)
        if latest:
            data[name] = latest
            print(f"Updated {name}: {latest[0]['title']}")
        else:
            print(f"No dated videos found for {name}; keeping the previous list.")
    except Exception as error:
        print(f"Skipped {name}; keeping the previous list: {error}")

OUTPUT.write_text(json.dumps(data, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
