import React from 'react';
import renderer from 'react-test-renderer';
import Loading from '../Loading';

describe('Loading', () => {
    it('default render', () => {
        const tree = renderer.create(
            <Loading />,
        ).toJSON();

        expect(tree).toMatchSnapshot();
    });

    it('should render with className', () => {
        const tree = renderer.create(
            <Loading className='some-class' />,
        ).toJSON();

        expect(tree).toMatchSnapshot();
    });

    it('should render with children', () => {
        const tree = renderer.create(
            <Loading>
                Some content
            </Loading>,
        ).toJSON();

        expect(tree).toMatchSnapshot();
    });

    it('should render without children', () => {
        const tree = renderer.create(
            <Loading isLoading>
                Some content
            </Loading>,
        ).toJSON();

        expect(tree).toMatchSnapshot();
    });
});
