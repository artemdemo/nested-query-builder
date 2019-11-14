import React from 'react';
import PropTypes from 'prop-types';
import _get from 'lodash/get';
import Loading from '../Loading/Loading';
import Select from '../../Select/Select';

import './AtomOperator.less';

/**
 * Object wrapper for Operator data object
 */
class Operator {
    static fromObject(data) {
        return new Operator(data.name, data.value);
    }

    constructor(name, value) {
        this.name = name;
        this.value = value;
    }
}

/**
 * Atom operator component
 */
class AtomOperator extends React.PureComponent {
    state = {
        operator: null,
        operators: [],
        value: '',
        loading: false,
        loadingError: false,
    };

    componentDidMount() {
        const { operatorName } = this.props;

        if (!operatorName) {
            // If `operatorName` is undefined, then it means that Atom was just added.
            // In this case operators should be requested in order not to stop user interaction.
            this.requestOperators();
        } else {
            this.setState({
                operator: new Operator(operatorName, operatorName),
            });
        }
    }

    onChangeOperator = (operator) => {
        const { onChange } = this.props;
        this.setState({
            operator,
        }, () => {
            onChange(operator);
        });
    };

    requestOperators() {
        const { onRequestOperators, operatorName } = this.props;
        const result = onRequestOperators();
        if (result instanceof Promise) {
            this.setState({ loading: true });
            result
                .then((dataList) => {
                    const operators = dataList.map(data => Operator.fromObject(data));
                    const operator = operators.find(item => item.value === operatorName);
                    this.setState({
                        operators,
                        operator: operator || operators[0],
                        loading: false,
                    });
                })
                .catch((err) => {
                    this.setState({
                        loading: false,
                        loadingError: true,
                    });
                    console.error(err);
                });
        } else {
            this.setState({ operators: result });
        }
    }

    renderSelect() {
        if (this.state.operators.length === 0) {
            return (
                <button
                    onClick={() => {
                        this.requestOperators();
                    }}
                    className='mr-1 atom-operator-placeholder form-control'
                >
                    {_get(this.state, 'operator.name', '')}
                </button>
            );
        }
        const disabled = this.state.loading || this.state.loadingError;
        return (
            <Select
                className='mr-1'
                list={this.state.operators}
                value={this.state.operator}
                onChange={this.onChangeOperator}
                disabled={disabled}
            />
        );
    }

    render() {
        return (
            <Loading
                className='predicate-atom'
                isLoading={this.state.loading}
            >
                {this.renderSelect()}
            </Loading>
        );
    }
}

AtomOperator.propTypes = {
    operatorName: PropTypes.string,
    onChange: PropTypes.func.isRequired,
    onRequestOperators: PropTypes.func.isRequired,
};

AtomOperator.defaultProps = {
    operatorName: null,
};

export default AtomOperator;
