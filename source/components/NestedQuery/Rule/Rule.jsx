import React from 'react';
import PropTypes from 'prop-types';
import Select from '../../Select/Select';

class Rule extends React.PureComponent {
    handleChange = () => {};

    render() {
        return (
            <div className='predicate-rule'>
                <Select
                    onChange={this.handleChange}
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
    onChange: PropTypes.func,
};

Rule.defaultProps = {
    data: {},
    onChange: null,
};

export default Rule;
