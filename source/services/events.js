import NanoEvents from 'nanoevents';

const emitter = new NanoEvents();

export const eventNames = {
    SET_QUERY: 'SET_QUERY',
};

export default emitter;
