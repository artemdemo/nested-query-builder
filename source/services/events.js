import NanoEvents from 'nanoevents';

const emitter = new NanoEvents();

export const eventNames = {
    SET_QUERY: 'SET_QUERY',
};

export const emitQuery = (query) => {
    emitter.emit(
        eventNames.SET_QUERY,
        // In order to prevent circular update `NestedQuery` will not replace query,
        // if it is the same object as provided before.
        // In order to replace query every time - it should be different object.
        {
            ...query,
        },
    );
};

export default emitter;
