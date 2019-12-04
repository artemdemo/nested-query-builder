import React from 'react';
import renderer from 'react-test-renderer';
import RuleButtons from '../RuleButtons';
import NQGroup from '../../NQGroup';
import NQObject from '../../NQObject';
import NQAtom from '../../NQAtom';

describe('RuleButtons', () => {
    it('default render', () => {
        const tree = renderer.create(
            <RuleButtons />,
        ).toJSON();

        expect(tree).toMatchSnapshot();
    });

    it('should render disabled', () => {
        const tree = renderer.create(
            <RuleButtons disabled />,
        ).toJSON();

        expect(tree).toMatchSnapshot();
    });

    it('should render with children', () => {
        const tree = renderer.create(
            <RuleButtons>
                some children
            </RuleButtons>,
        ).toJSON();

        expect(tree).toMatchSnapshot();
    });

    it('should render delete button NQObject', () => {
        const tree = renderer.create(
            <RuleButtons
                parent={new NQObject({
                    predicate: new NQGroup({
                        predicates: [
                            new NQAtom({}),
                            new NQAtom({}),
                        ],
                    }),
                })}
            />,
        ).toJSON();

        expect(tree).toMatchSnapshot();
    });

    describe('should render delete button', () => {
        it('with NQGroup', () => {
            const tree = renderer.create(
                <RuleButtons
                    parent={new NQObject({
                        predicate: new NQGroup({
                            predicates: [
                                new NQAtom({}),
                                new NQAtom({}),
                            ],
                        }),
                    })}
                />,
            ).toJSON();

            expect(tree).toMatchSnapshot();
        });

        it('without NQGroup', () => {
            const tree = renderer.create(
                <RuleButtons
                    parent={new NQObject({
                        predicate: new NQAtom({}),
                    })}
                />,
            ).toJSON();

            expect(tree).toMatchSnapshot();
        });
    });
});
