# Khmer preview requests

Give ChatGPT or Claude a story idea, language and length. The agent writes the Khmer script and prepares the visual composition. GitHub runs the prepared episode. It has no language model or paid API.

Follow AGENTS.md for approvals and free usage. Before submitting, confirm free compute and storage or a hard zero-spend cap. Do not submit a second request while a preview is pending. Keep the original pirate example unchanged.

For a new story, create shorts/<episode>/index.ts with a registered 1080×1920, 30 fps Remotion composition. Include all episode assets there, use ../../kit imports, and leave narration and Khmer captions to the mixer. Allow 250 ms between spoken lines. Keep each line short enough for one caption. Preview duration is 1–60 seconds.

After approval, the agent submits render-request.json at repository root on main with the following structure. Changing that file starts one preview. Keep examples in documentation to avoid unintentional renders.

```json
{"episode":"pirate-ship","composition":"PirateShip","seconds":10,"lines":["មើលនោះ! កប៉ាល់ចោរសមុទ្រកំពុងធ្វើដំណើរ។","ដំណើរផ្សងព្រេងថ្មីកំពុងរង់ចាំយើង!"]}
```

The pirate example uses the first ten seconds of the upstream scene. For other episodes specify the folder name and registered composition ID. To repeat an identical request, use the episode workflow's manual trigger with an existing request. If a voice exceeds the available time by more than the mixer allows, shorten the script. The mixer limits speed to 1.25×.

Check the workflow result and report actual links for khmer-voice (WAV and SRT) and khmer-preview (MP4 and stream report). Download within three days. Review pronunciation, subtitle cuts and visual framing before final export. No automatic publishing.
