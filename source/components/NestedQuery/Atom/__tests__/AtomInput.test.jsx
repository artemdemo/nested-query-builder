import React from 'react';
import renderer from 'react-test-renderer';
import AtomInput from '../AtomInput';
import NQAtom from '../../NQAtom';

describe('AtomInput', () => {
    it('default render', () => {
        const tree = renderer.create(
            <AtomInput
                data={new NQAtom({})}
                onChange={() => {}}
            />,
        ).toJSON();

        expect(tree).toMatchSnapshot();
    });
});
