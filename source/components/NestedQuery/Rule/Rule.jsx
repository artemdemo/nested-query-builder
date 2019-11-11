import React from 'react';
import PropTypes from 'prop-types';
import classnames from 'classnames';
import Select from '../../Select/Select';
import Loading from '../../Loading/Loading';
import RuleButtons from '../RuleButtons/RuleButtons';
import { predicateTypes } from '../constants';
import NQAtom from '../NQAtom';
import NQGroup from '../NQGroup';
import NQObject from '../NQObject';
import NQRule, { $ID } from '../NQRule';

import './Rule.less';

const SELECT_PLACEHOLDER = {
    name: 'Select...',
    value: 'Select...',
    disabled: true,
};

class Rule extends React.PureComponent {
    constructor(props) {
        super(props);

        this.state = {
            loading: false,
            loadingError: false,
            viewName: '',
            selectList: [],
            selectedValue: SELECT_PLACEHOLDER,
        };
    }

    static getDerivedStateFromProps(props) {
        const isRule = props.data instanceof NQRule;
        const isAtom = props.data instanceof NQAtom;
        const isGroup = props.data instanceof NQGroup;
        const isObject = props.data instanceof NQObject;
        if (isRule && !isAtom && !isGroup && !isObject) {
            return {
                selectedValue: SELECT_PLACEHOLDER,
            };
        }
        return null;
    }

    componentDidMount() {
        const { data } = this.props;
        const isNQObject = data instanceof NQObject;
        const isNQAtom = data instanceof NQAtom;
        if (isNQObject || isNQAtom) {
            if (data.name) {
                this.setState({
                    viewName: data.name,
                });
            }
        } else {
            this.requestData();
        }
    }

    onAddRule = () => {
        const { parentGroup, onAddRule } = this.props;
        onAddRule(parentGroup);
    };

    onAddGroup = () => {
        const { parentGroup, onAddGroup } = this.props;
        onAddGroup(parentGroup);
    };

    onDelete = () => {
        const { data, onDelete } = this.props;
        onDelete(data);
    };

    requestData() {
        const { onRequestData, parent, data } = this.props;
        const result = onRequestData(parent);
        if (result instanceof Promise) {
            this.setState({ loading: true });
            result
                .then((options) => {
                    const selectList = [
                        SELECT_PLACEHOLDER,
                        ...options.map(item => ({
                            ...item,
                            value: item.baseRi,
                        })),
                    ];
                    const selectedValue = selectList.find(item => item.baseRi === data.baseRi);
                    this.setState({
                        selectList,
                        selectedValue: selectedValue || SELECT_PLACEHOLDER,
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
            this.setState({
                selectList: result,
                loading: false,
            });
        }
    }

    /**
     *
     * @param item {object}
     * @param item.name {string}
     * @param item.value {string}
     * @param item.type {string}
     * @param item.baseRi {string} - resource identifier (arbitrary id, provided by the user)
     */
    handleChange = (item) => {
        const { onChange } = this.props;
        this.setState({
            selectedValue: item,
        });
        if (item.type === predicateTypes.ATOM) {
            onChange(new NQAtom({
                [$ID]: item[$ID],
                name: item.name,
                baseRi: item.baseRi,
            }, item));
        } else if (item.type === predicateTypes.GROUP) {
            onChange(new NQGroup({
                [$ID]: item[$ID],
                // By default I'm adding general `NQRule`.
                // It will be placeholder for the next selection.
                predicates: [new NQRule({})],
            }, item));
        } else if (item.type === predicateTypes.OBJECT) {
            onChange(new NQObject({
                [$ID]: item[$ID],
                name: item.name,
                baseRi: item.baseRi,
                // `object` could have only one predicate.
                // The easiest solution is to have group placed there by default.
                predicate: new NQGroup({
                    // By default I'm adding general `NQRule`.
                    // It will be placeholder for the next selection.
                    predicates: [new NQRule({})],
                }),
            }, item));
        }
    };

    renderSelect() {
        if (this.state.selectList.length === 0) {
            return (
                <button
                    onClick={() => {
                        this.requestData();
                    }}
                    className='form-control'
                >
                    {this.state.viewName}
                </button>
            );
        }
        const disabled = this.state.loading || this.state.loadingError;
        return (
            <Select
                onChange={this.handleChange}
                value={this.state.selectedValue}
                disabled={disabled}
                list={this.state.selectList}
            />
        );
    }

    render() {
        const { level, parentGroup } = this.props;
        const disabled = this.state.loading || this.state.loadingError;
        return (
            <div
                className={classnames({
                    'predicate-rule': true,
                    'border border-danger rounded-lg': this.state.loadingError,
                })}
            >
                <RuleButtons
                    onAddRule={this.onAddRule}
                    onAddGroup={this.onAddGroup}
                    onDelete={this.onDelete}
                    disabled={disabled}
                    level={level}
                    parentGroup={parentGroup}
                >
                    <Loading isLoading={this.state.loading}>
                        {this.renderSelect()}
                    </Loading>
                </RuleButtons>
                {this.props.children}
            </div>
        );
    }
}

Rule.propTypes = {
    data: PropTypes.oneOfType([
        PropTypes.instanceOf(NQRule),
        PropTypes.instanceOf(NQObject),
        PropTypes.instanceOf(NQGroup),
    ]).isRequired,
    // Closest data parent - it could be object or group.
    // I need it in order to fetch predicates list from the server.
    parent: PropTypes.oneOfType([
        PropTypes.instanceOf(NQGroup),
        PropTypes.instanceOf(NQObject),
    ]),
    // Parent group.
    // I need it in order to add siblings in the same group.
    parentGroup: PropTypes.instanceOf(NQGroup),
    level: PropTypes.number,
    onChange: PropTypes.func,
    onAddRule: PropTypes.func.isRequired,
    onAddGroup: PropTypes.func.isRequired,
    onDelete: PropTypes.func.isRequired,
    onRequestData: PropTypes.func.isRequired,
};

Rule.defaultProps = {
    parent: null,
    parentGroup: null,
    level: 0,
    onChange: null,
};

export default Rule;
