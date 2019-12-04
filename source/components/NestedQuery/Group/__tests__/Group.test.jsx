import React from 'react';
import renderer from 'react-test-renderer';
import Group from '../Group';
import NQGroup from '../../NQGroup';
import NQAtom from '../../NQAtom';

jest.mock('uuid/v4');
jest.mock('../GroupOperator');

describe('Group', () => {
    it('default render', () => {
        const tree = renderer.create(
            <Group
                data={new NQGroup({})}
                onOperatorChange={() => {}}
            />,
        ).toJSON();

        expect(tree).toMatchSnapshot();
    });

    it('should render with children', () => {
        const tree = renderer.create(
            <Group
                data={new NQGroup({})}
                onOperatorChange={() => {}}
            >
                some child
            </Group>,
        ).toJSON();

        expect(tree).toMatchSnapshot();
    });

    it('should render with 1 predicate', () => {
        const tree = renderer.create(
            <Group
                data={new NQGroup({
                    predicates: [
                        new NQAtom({}),
                    ],
                })}
                onOperatorChange={() => {}}
            >
                some child
            </Group>,
        ).toJSON();

        expect(tree).toMatchSnapshot();
    });

    it('should render with 2 predicates', () => {
        const tree = renderer.create(
            <Group
                data={new NQGroup({
                    predicates: [
                        new NQAtom({}),
                        new NQAtom({}),
                    ],
                })}
                onOperatorChange={() => {}}
            >
                some child
            </Group>,
        ).toJSON();

        expect(tree).toMatchSnapshot();
    });
});
