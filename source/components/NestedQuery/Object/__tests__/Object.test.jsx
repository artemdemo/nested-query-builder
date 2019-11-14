import React from 'react';
import renderer from 'react-test-renderer';
import Object from '../Object';

describe('Object', () => {
    it('default render', () => {
        const tree = renderer.create(
            <Object />,
        ).toJSON();

        expect(tree).toMatchSnapshot();
    });

    it('should render with children', () => {
        const tree = renderer.create(
            <Object>
                Some content
            </Object>,
        ).toJSON();

        expect(tree).toMatchSnapshot();
    });
});
