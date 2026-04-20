export type AudioGroup = {
  id: string;
  code: string;
  title: string;
  description: string;
  audioUrl: string;
};

export const audioGroups: AudioGroup[] = [
  {
    id: "a1",
    code: "A1",
    title: "Grupo A1",
    description: "Ouça o áudio do grupo A1.",
    audioUrl: "/audio/a1.ogg",
  },
  {
    id: "a2",
    code: "A2",
    title: "Grupo A2",
    description: "Ouça o áudio do grupo A2.",
    audioUrl: "/audio/a2.ogg",
  },
  {
    id: "a3",
    code: "A3",
    title: "Grupo A3",
    description: "Ouça o áudio do grupo A3.",
    audioUrl: "/audio/a3.ogg",
  },
  {
    id: "a4",
    code: "A4",
    title: "Grupo A4",
    description: "Ouça o áudio do grupo A4.",
    audioUrl: "/audio/a4.ogg",
  },
  {
    id: "a5",
    code: "A5",
    title: "Grupo A5",
    description: "Ouça o áudio do grupo A5.",
    audioUrl: "/audio/a5.ogg",
  },
  {
    id: "a6",
    code: "A6",
    title: "Grupo A6",
    description: "Ouça o áudio do grupo A6.",
    audioUrl: "/audio/a6.ogg",
  },
];

export function getAudioGroup(id: string) {
  return audioGroups.find((group) => group.id === id.toLowerCase());
}
