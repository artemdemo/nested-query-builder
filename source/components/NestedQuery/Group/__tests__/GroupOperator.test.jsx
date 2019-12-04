import React from 'react';
import renderer from 'react-test-renderer';
import GroupOperator from '../GroupOperator';
import NQGroup from '../../NQGroup';
import NQAtom from '../../NQAtom';

describe('GroupOperator', () => {
    it('default render', () => {
        const tree = renderer.create(
            <GroupOperator
                data={new NQGroup({})}
                onClick={() => {}}
            />,
        ).toJSON();

        expect(tree).toMatchSnapshot();
    });

    it('should render with 1 predicate', () => {
        const tree = renderer.create(
            <GroupOperator
                data={new NQGroup({
                    predicate: [
                        new NQAtom({}),
                    ],
                })}
                onClick={() => {}}
            />,
        ).toJSON();

        expect(tree).toMatchSnapshot();
    });

    it('should render with 2 predicates', () => {
        const tree = renderer.create(
            <GroupOperator
                data={new NQGroup({
                    predicates: [
                        new NQAtom({}),
                        new NQAtom({}),
                    ],
                })}
                onClick={() => {}}
            />,
        ).toJSON();

        expect(tree).toMatchSnapshot();
    });
});
