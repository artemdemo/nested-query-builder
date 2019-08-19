import React from 'react';
import PropTypes from 'prop-types';
import Select from '../../Select/Select';

class Rule extends React.PureComponent {
    render() {
        return (
            <div className='predicate-rule'>
                <Select
                    list={[
                        {name: '1', value: '1'},
                        {name: '2', value: '2'},
                    ]}
                />
            </div>
        );
    }
}

Rule.propTypes = {
    data: PropTypes.shape({}),
};

Rule.defaultProps = {
    data: {},
};

export default Rule;
