import React from 'react';
import PropTypes from 'prop-types';
import Select from '../../Select/Select';
import Icon from '../../Icon/Icon';
import { predicateTypes } from '../constants';
import NQAtom from '../NQAtom';
import NQGroup from '../NQGroup';
import NQObject from '../NQObject';

import './Rule.less';

class Rule extends React.PureComponent {
    constructor(props) {
        super(props);

        this.state = {
            loading: true,
            data: [],
        };
    }

    componentDidMount() {
        const { onRequestData } = this.props;
        const result = onRequestData();
        if (result instanceof Promise) {
            result.then(data => this.setState({
                data,
                loading: false,
            }));
        } else {
            this.setState({
                data: result,
                loading: false,
            });
        }
    }

    handleChange = (item) => {
        const { onChange } = this.props;
        if (item.type === predicateTypes.ATOM) {
            onChange(new NQAtom({
                $id: item.$id,
            }, item));
        } else if (item.type === predicateTypes.GROUP) {
            onChange(new NQGroup({
                $id: item.$id,
            }, item));
        } else if (item.type === predicateTypes.OBJECT) {
            onChange(new NQObject({
                $id: item.$id,
            }, item));
        }
    };

    render() {
        return (
            <div className='predicate-rule'>
                {this.state.loading ? <Icon name='spinner' /> : null}
                <Select
                    onChange={this.handleChange}
                    placeholder='Select...'
                    disabled={this.state.loading}
                    list={this.state.data}
                />
                {this.props.children}
            </div>
        );
    }
}

Rule.propTypes = {
    data: PropTypes.shape({}),
    onChange: PropTypes.func,
    onRequestData: PropTypes.func.isRequired,
};

Rule.defaultProps = {
    data: {},
    onChange: null,
};

export default Rule;
