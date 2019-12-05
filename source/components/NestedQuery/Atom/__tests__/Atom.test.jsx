import React from 'react';
import renderer from 'react-test-renderer';
import Atom from '../Atom';
import NQAtom from '../../NQAtom';

jest.mock('uuid/v4');
jest.mock('../AtomInput');
jest.mock('../AtomOperator');

describe('Atom', () => {
    it('default render', () => {
        const tree = renderer.create(
            <Atom
                data={new NQAtom({})}
                onChange={() => {}}
            />,
        ).toJSON();

        expect(tree).toMatchSnapshot();
    });
});
