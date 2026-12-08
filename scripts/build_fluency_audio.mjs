import {execFile} from 'node:child_process';
import {mkdtemp, mkdir, rm, writeFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {promisify} from 'node:util';
import {MISSIONS} from '../dist/fluency/curriculum.mjs';
import {CASES} from '../dist/fluency/dispatch_cases.mjs';

const exec = promisify(execFile);
const cache = await mkdtemp(join(tmpdir(), 'english-quest-fluency-'));
const output = fileURLToPath(new URL('../dist/fluency/audio/', import.meta.url));
const voices = ['slt','rms','awb','kal16'];
await mkdir(output, {recursive:true});
const lessonTracks = MISSIONS.flatMap(mission => mission.forms.flatMap((form, phase) => [
  {name:`${mission.id}-${phase}`, text:form.listening.audio, voice:voices[phase], rate:mission.band === 'starter' ? 0.9 : 1},
  {name:`${mission.id}-${phase}-model`, text:form.speaking.model, voice:voices[(phase + 1) % voices.length], rate:1}
]));
const caseTracks = CASES.flatMap((scene, index) => [
  {name:`case-${scene.id}`, text:scene.audio, voice:voices[index % voices.length], rate:scene.band === 'starter' ? 0.9 : 1},
  {name:`case-${scene.id}-model`, text:scene.reply.model, voice:voices[(index + 1) % voices.length], rate:1},
  ...scene.reactions.map((line, branch)=>({name:`case-${scene.id}-reply-${branch}`,text:line,voice:voices[(index + 2) % voices.length],rate:scene.band === 'starter' ? 0.9 : 1}))
]);
const tracks = process.argv.includes('--cases-only') ? caseTracks : [...lessonTracks,...caseTracks];

try {
  for (let index = 0; index < tracks.length; index += 6) {
    await Promise.all(tracks.slice(index, index + 6).map(async ({name, text, voice, rate}) => {
      const input = `${name}.txt`;
      await writeFile(join(cache, input), text.replaceAll('’', "'"));
      await exec('ffmpeg', ['-hide_banner','-loglevel','error','-y','-f','lavfi','-i',
        `flite=textfile=${input}:voice=${voice}`, '-af', `atempo=${rate},apad=pad_dur=0.25`, '-ac', '1',
        '-codec:a', 'libmp3lame', '-b:a', '32k', join(output, `${name}.mp3`)], {cwd:cache});
    }));
  }
} finally {
  await rm(cache, {recursive:true, force:true});
}
console.log(`Built ${tracks.length} local English audio clips.`);
