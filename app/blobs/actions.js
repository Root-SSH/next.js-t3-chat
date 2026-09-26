'use server';
import { getStore } from '@netlify/blobs';
import { uploadDisabled } from 'utils';

function store() {
    return getStore({ name: 'shapes', consistency: 'strong' });
}

// Server actions are public endpoints, so validate everything coming from the client
const keyPattern = /^[a-z0-9-]{1,64}$/;

function assertValidKey(key) {
    if (typeof key !== 'string' || !keyPattern.test(key)) throw new Error('Invalid shape name');
}

function sanitizeParameters(parameters) {
    const { name, seed, edges, growth, colors } = parameters ?? {};
    assertValidKey(name);
    const isInt = (v, min, max) => Number.isInteger(v) && v >= min && v <= max;
    const isColor = (v) => typeof v === 'string' && /^#[0-9a-f]{6}$/i.test(v);
    if (!isInt(edges, 3, 20) || !isInt(growth, 2, 9)) throw new Error('Invalid shape parameters');
    if (!Array.isArray(colors) || colors.length !== 2 || !colors.every(isColor)) throw new Error('Invalid colors');
    if (typeof seed !== 'number' || !Number.isFinite(seed)) throw new Error('Invalid seed');
    return { name, seed, edges, growth, colors };
}

export async function uploadShapeAction({ parameters }) {
    if (uploadDisabled) throw new Error('Sorry, uploads are disabled');

    parameters = sanitizeParameters(parameters);
    const key = parameters.name;
    await store().setJSON(key, parameters);
    console.log('Stored shape with parameters:', parameters, 'to key:', key);
}

export async function listShapesAction() {
    const data = await store().list();
    const keys = data.blobs.map(({ key }) => key);
    return keys;
}

export async function getShapeAction({ keyName }) {
    assertValidKey(keyName);
    const data = await store().get(keyName, { type: 'json' });
    return data;
}
